"""Opt-in, restart-safe scheduled FBM refresh.

Native HA event listeners only; never run unless options opt in.
Maintenance ticks perform one group or five-player batch. Initial downloads
continue between batches with pacing and a separately persisted cursor.
Only public team data is visible in the regular HA sensor.
"""
from __future__ import annotations

import asyncio
from datetime import date, datetime, timedelta, timezone

from homeassistant.core import callback
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.storage import Store

from .competition_sync import sync_group
from .competition_player_stats import sync_player_stats_batch
from .competition_refresh_policy import should_poll_group
from .const import DOMAIN
from .team_matches import RESULT_EVENT, anchor_team_name, newly_finished

# Repair issue after this many consecutive failed group refreshes;
# competition_changed (phase/group change) warns immediately.
FAILURE_ISSUE_THRESHOLD = 3
STALE_SNAPSHOT_AGE = timedelta(days=8)

GROUP_INTERVAL = timedelta(minutes=5)
PLAYER_INTERVAL = timedelta(minutes=10)
PLAYER_CYCLE_DELAY = timedelta(hours=24)
PLAYER_PENDING_RECHECK_DELAY = timedelta(hours=6)
PLAYER_FULL_RECHECK_INTERVAL = timedelta(days=7)
ROSTER_FULL_RECHECK_INTERVAL = timedelta(days=1)
GROUP_PARTIAL_RETRY_INTERVAL = timedelta(minutes=30)
BOOTSTRAP_BATCH_PAUSE = 2
BOOTSTRAP_ERROR_PAUSE = 10
BOOTSTRAP_MAX_ERROR_PAUSE = 300


class CompetitionAutoUpdater:
    def __init__(self, hass, entry_id: str, client, archive_path, archive_factory):
        self.hass = hass
        self.entry_id = entry_id
        self.client = client
        self.archive_path = archive_path
        self.archive_factory = archive_factory
        self.storage = Store(hass, 1, f"fbm_auto_sync_{entry_id}", private=True,
                             atomic_writes=True)
        self._cancel = []
        self._tasks = set()
        self._stopped = False
        self._players_enabled = False
        self._bootstrap_task = None
        self._group_lock = asyncio.Lock()
        self._player_lock = asyncio.Lock()
        self._store_lock = asyncio.Lock()
        self.group_checked_at = {}
        self._consecutive_failures = {}
        self._reported_matches = set()
        self.health = {"groups": {"status": "pending", "last_run": None},
                       "players": {"status": "pending", "last_run": None}}

    async def _mark(self, kind, status, metrics=None):
        # Persist only bounded numeric counters, never names, player IDs,
        # error messages, match details or raw FBM responses.
        record = {"status": status,
                  "last_run": datetime.now(timezone.utc).isoformat()}
        if kind == "players" and type(metrics) is dict:
            for key in ("processed", "saved", "skipped_unchanged",
                        "errors", "players_without_match_data",
                        "players_zero_appearances", "players_cached_complete",
                        "players_queried", "players_incomplete_cache",
                        "players_missing_points", "retry_pending"):
                value = metrics.get(key)
                if type(value) is int and 0 <= value <= 100:
                    record[key] = value
        self.health[kind] = record
        try:
            await self._save_state({"health": {kind: record}})
        except Exception:
            # Storage failure must not suppress live HA diagnostics or
            # interfere with already archived competition snapshots.
            pass
        async_dispatcher_send(self.hass, f"fbm_competitions_refresh_{self.entry_id}")

    def _issue(self, group, key, placeholders):
        try:
            from homeassistant.helpers import issue_registry as ir
            ir.async_create_issue(
                self.hass, DOMAIN,
                f"{self.entry_id}_{key}_{group['group_id']}",
                is_fixable=False, severity=ir.IssueSeverity.WARNING,
                translation_key=key,
                translation_placeholders=placeholders)
        except Exception:
            pass

    def _clear_issues(self, group):
        try:
            from homeassistant.helpers import issue_registry as ir
            for key in ("refresh_failed", "competition_changed",
                        "stale_snapshot"):
                ir.async_delete_issue(
                    self.hass, DOMAIN,
                    f"{self.entry_id}_{key}_{group['group_id']}")
        except Exception:
            pass

    def _group_placeholders(self, group):
        return {"team": group.get("team_name") or "FBM",
                "group": group.get("group_name") or "",
                "phase": group.get("phase_name") or ""}

    async def async_start(self, groups: bool, players: bool):
        # Restore diagnostics independently of work cursors after a restart.
        try:
            snapshot = await self._read_state()
            saved = snapshot.get("health", {})
            checks = snapshot.get("group_checked_at", {})
            if type(checks) is dict:
                self.group_checked_at = {k: v for k, v in checks.items()
                    if type(k) is str and 0 < len(k) <= 512
                    and type(v) is str and len(v) < 64}
            if type(saved) is dict:
                for kind in ("groups", "players"):
                    record = saved.get(kind)
                    if (type(record) is dict
                            and record.get("status") in
                            ("ok", "partial", "failed", "no_followed_groups", "no_standings", "no_roster")
                            and type(record.get("last_run")) is str
                            and len(record["last_run"]) < 64):
                        try:
                            stamp = datetime.fromisoformat(record["last_run"])
                        except ValueError:
                            continue
                        if stamp.tzinfo is not None:
                            self.health[kind] = {
                                "status": record["status"],
                                "last_run": record["last_run"]}
                            if kind == "players":
                                for key in ("processed", "saved",
                                            "skipped_unchanged", "errors",
                                            "players_without_match_data",
                                            "players_zero_appearances",
                                            "players_cached_complete",
                                            "players_queried",
                                            "players_incomplete_cache",
                                            "players_missing_points",
                                            "retry_pending"):
                                    value = record.get(key)
                                    if type(value) is int and 0 <= value <= 100:
                                        self.health[kind][key] = value
        except Exception:
            # A broken state store should not prevent the scheduler starting.
            pass
        if groups:
            self._cancel.append(async_track_time_interval(
                self.hass, self._group_tick, GROUP_INTERVAL))
        if players:
            self._players_enabled = True
            self._cancel.append(async_track_time_interval(
                self.hass, self._player_tick, PLAYER_INTERVAL))
            self.request_bootstrap()

    async def async_stop(self):
        self._stopped = True
        for cancel in self._cancel:
            cancel()
        self._cancel.clear()
        for task in list(self._tasks):
            task.cancel()
        if self._tasks:
            await asyncio.gather(*self._tasks, return_exceptions=True)

    @callback
    def _group_tick(self, _now):
        if not self._stopped and not self._group_lock.locked():
            self._spawn(self._run_group())

    @callback
    def _player_tick(self, _now):
        if not self._stopped and not self._player_lock.locked():
            self._spawn(self._run_players())
            self.request_bootstrap()

    @callback
    def request_bootstrap(self):
        """Wake initial downloads after startup, following or roster refresh."""
        if (self._stopped or not self._players_enabled
                or (self._bootstrap_task is not None
                    and not self._bootstrap_task.done())):
            return
        self._bootstrap_task = self.hass.async_create_background_task(
            self._run_bootstrap(), f"fbm_initial_sync_{self.entry_id}")
        self._tasks.add(self._bootstrap_task)
        self._bootstrap_task.add_done_callback(self._tasks.discard)

    async def _run_bootstrap(self):
        # Share the maintenance lock so player requests never overlap.
        async with self._player_lock:
            try:
                await self._run_bootstrap_impl()
            except Exception:
                await self._mark("players", "failed")

    async def _run_bootstrap_impl(self):
        while not self._stopped:
            archive, groups = await self._archive_and_groups()
            state = await self._read_state()
            followed = {g["group_id"] for g in groups}
            completed = set(state.get("bootstrap_completed_groups", [])) & followed
            cursor = state.get("bootstrap", {})
            group_id = cursor.get("group_id")
            if group_id not in followed or group_id in completed:
                group_id = await self.hass.async_add_executor_job(
                    self._bootstrap_priority, archive,
                    [g for g in groups if g["group_id"] not in completed])
                cursor = {"group_id": group_id, "team_index": 0, "offset": 0}
            if group_id is None:
                return
            selected = next(g for g in groups if g["group_id"] == group_id)
            identity = {k: selected[k] for k in
                        ("season_id", "phase_id", "group_id")}
            identity["season_verified"] = True
            standing = await self.hass.async_add_executor_job(
                archive.latest, identity, "standings")
            rows = (standing or {}).get("payload", {}).get("clasificacion", [])
            team_ids = [row["id"] for row in rows[:20]]
            team_index = int(cursor.get("team_index", 0))
            if team_index >= len(team_ids):
                completed.add(group_id)
                await self._save_state({"bootstrap": {},
                    "bootstrap_completed_groups": sorted(completed)})
                continue
            # Wait for the group download to supply every team's roster.
            roster = await self.hass.async_add_executor_job(
                archive.latest, identity, "roster", team_ids[team_index])
            if roster is None:
                await self._save_state({"bootstrap": cursor})
                return
            retry_at = cursor.get("retry_at")
            if retry_at:
                remaining = (datetime.fromisoformat(retry_at)
                             - datetime.now(timezone.utc)).total_seconds()
                if remaining > 0:
                    await asyncio.sleep(min(remaining, BOOTSTRAP_MAX_ERROR_PAUSE))
                cursor.pop("retry_at", None)
                await self._save_state({"bootstrap": cursor})
            if self._stopped:
                return
            response = await sync_player_stats_batch(
                self.client, archive, identity, team_ids[team_index],
                offset=int(cursor.get("offset", 0)), limit=5)
            if response.get("status") == "not_followed":
                continue
            if response.get("status") not in ("ok", "partial"):
                await self._mark("players", "failed")
                return
            failures = int(cursor.get("failures", 0))
            retry = response.get("errors", 0) > 0 and not cursor.get("retry_attempt")
            pause = BOOTSTRAP_BATCH_PAUSE
            if response.get("errors", 0) > 0:
                failures = min(failures + 1, 6)
                pause = min(BOOTSTRAP_ERROR_PAUSE * 2 ** (failures - 1),
                            BOOTSTRAP_MAX_ERROR_PAUSE)
            else:
                failures = 0
            if retry:
                cursor = {**cursor, "retry_attempt": 1}
            else:
                offset = response.get("next_offset")
                cursor = {"group_id": group_id,
                          "team_index": team_index if offset is not None else team_index + 1,
                          "offset": offset if offset is not None else 0}
            cursor["failures"] = failures
            cursor["retry_at"] = (datetime.now(timezone.utc)
                                  + timedelta(seconds=pause)).isoformat()
            # Each batch is committed before sleeping. Restart resumes here.
            await self._save_state({"bootstrap": cursor})
            await self._mark("players", response["status"], {
                **response, "retry_pending": int(retry)})
            await asyncio.sleep(pause)
            cursor.pop("retry_at", None)
            await self._save_state({"bootstrap": cursor})

    def _spawn(self, coro):
        task = self.hass.async_create_task(coro)
        self._tasks.add(task)
        task.add_done_callback(self._tasks.discard)

    async def _read_state(self):
        state = await self.storage.async_load()
        return state if type(state) is dict else {}

    async def _save_state(self, state):
        # Read/merge per-workstream cursor so concurrent timers cannot
        # overwrite one another's state in Home Assistant's Store.
        async with self._store_lock:
            current = await self._read_state()
            # Preserve both workstream health records when their timers overlap.
            if "health" in state:
                previous = current.get("health", {})
                if type(previous) is not dict:
                    previous = {}
                current["health"] = {**previous, **state["health"]}
                state = {key: val for key, val in state.items() if key != "health"}
            current.update(state)
            await self.storage.async_save(current)

    async def _archive_and_groups(self):
        # Do not create DB when there is no followed group; all source
        # names come from the explicit native selection flow.
        from pathlib import Path
        if not await self.hass.async_add_executor_job(
                Path(self.archive_path).is_file):
            return None, []
        archive = await self.hass.async_add_executor_job(
            self.archive_factory, self.archive_path)
        groups = await self.hass.async_add_executor_job(
            archive.followed_with_anchor)
        return archive, [g for g in groups if g.get("anchor_team_id")]

    async def _run_group(self):
        async with self._group_lock:
            if self._stopped:
                return
            try:
                await self._run_group_impl()
            except Exception:
                # Include archive/store errors, not just remote API failures.
                # Do not expose private FBM data in Home Assistant state.
                await self._mark("groups", "failed")

    async def _run_group_impl(self):
        if self._stopped:
            return
        archive, groups = await self._archive_and_groups()
        if not groups:
            await self._mark("groups", "no_followed_groups")
            return
        state = await self._read_state()
        index = int(state.get("group_index", 0)) % len(groups)
        checks = state.get("group_checked_at", {})
        if type(checks) is not dict:
            checks = {}
        partial_groups = state.get("group_partial_at", {})
        if type(partial_groups) is not dict:
            partial_groups = {}
        now_utc = datetime.now(timezone.utc)
        # Skip quiet groups without spending a network turn on them.
        for offset in range(len(groups)):
            candidate_index = (index + offset) % len(groups)
            group = groups[candidate_index]
            group_id = group["group_id"]
            identity = {**{k: group[k] for k in
                           ("season_id", "phase_id", "group_id")},
                        "season_verified": True}
            snapshot = await self.hass.async_add_executor_job(
                archive.latest, identity, "fixtures")
            retry_at = partial_groups.get(group_id)
            if type(retry_at) is str:
                try:
                    partial_age = now_utc - datetime.fromisoformat(retry_at)
                except (ValueError, TypeError):
                    partial_age = GROUP_PARTIAL_RETRY_INTERVAL
                if timedelta(0) <= partial_age < GROUP_PARTIAL_RETRY_INTERVAL:
                    continue
                index = candidate_index
                break
            if (snapshot is None or should_poll_group(
                    snapshot.get("payload"), checks.get(group_id), now_utc)):
                index = candidate_index
                break
        else:
            return
        # Advance even after a network failure so one group does not
        # permanently block others. Never follow automatically.
        await self._save_state({"group_index": (index + 1) % len(groups)})
        if self._stopped:
            return
        # Refresh all official rosters daily, even if no fixture
        # result changed. Newly registered players and corrections must not
        # remain hidden just because match scores are unchanged.
        roster_checks = state.get("roster_checked_at", {})
        if type(roster_checks) is not dict:
            roster_checks = {}
        last_roster = roster_checks.get(group_id)
        try:
            stamp = datetime.fromisoformat(last_roster) if type(last_roster) is str else None
            full_rosters_due = (stamp is None or stamp.tzinfo is None
                or datetime.now(timezone.utc) - stamp >= ROSTER_FULL_RECHECK_INTERVAL)
        except ValueError:
            full_rosters_due = True
        now = date.today()
        previous_matches = []
        try:
            before = await self.hass.async_add_executor_job(
                archive.latest, identity, "fixtures")
            if before:
                previous_matches = before.get("payload", {}).get(
                    "partidos") or []
                observed = before.get("observed_at")
                if observed:
                    stamp = datetime.fromisoformat(
                        str(observed).replace("Z", "+00:00"))
                    if stamp.tzinfo is not None and \
                            datetime.now(timezone.utc) - stamp \
                            > STALE_SNAPSHOT_AGE:
                        self._issue(group, "stale_snapshot",
                                    self._group_placeholders(group))
        except Exception:
            previous_matches = []
        try:
            response = await sync_group(
                self.client, archive, group["anchor_team_id"],
                now - timedelta(days=45), now + timedelta(days=60),
                fetch_rosters=True if full_rosters_due else "on_change",
                whole_season=True,
                expected_competition={k: group[k] for k in
                                      ("season_id", "phase_id", "group_id")})
            status = response.get("status") if isinstance(response, dict) else None
            if full_rosters_due and status == "ok":
                roster_checks = {k: v for k, v in roster_checks.items()
                                 if k in {item["group_id"] for item in groups}}
                roster_checks[group_id] = datetime.now(timezone.utc).isoformat()
                await self._save_state({"roster_checked_at": roster_checks})
            if status in ("ok", "partial"):
                # Bound Store metadata to current followed groups only.
                checks = {key: val for key, val in checks.items()
                          if key in {item["group_id"] for item in groups}}
                checks[group_id] = datetime.now(timezone.utc).isoformat()
                partial_groups = {key: value for key, value in partial_groups.items()
                                  if key in checks}
                if status == "partial":
                    partial_groups[group_id] = checks[group_id]
                else:
                    partial_groups.pop(group_id, None)
                await self._save_state({"group_checked_at": checks,
                                        "group_partial_at": partial_groups})
                self.group_checked_at = checks
            if status == "competition_changed":
                self._issue(group, "competition_changed",
                            self._group_placeholders(group))
            elif status in ("ok", "partial"):
                self._consecutive_failures.pop(group_id, None)
                self._clear_issues(group)
                # Fire one bus event per newly finished anchor match.
                try:
                    after = await self.hass.async_add_executor_job(
                        archive.latest, identity, "fixtures")
                    standings = await self.hass.async_add_executor_job(
                        archive.latest, identity, "standings")
                    ranking = (standings or {}).get("payload", {}).get(
                        "clasificacion") or []
                    team = anchor_team_name(group, ranking)
                    current = (after or {}).get("payload", {}).get(
                        "partidos") or []
                    for match in newly_finished(
                            previous_matches, current, team):
                        dedupe = f"{group_id}:{match.get('id')}"
                        if dedupe in self._reported_matches:
                            continue
                        self._reported_matches.add(dedupe)
                        self.hass.bus.async_fire(RESULT_EVENT, {
                            **match,
                            "group_name": group.get("group_name"),
                            "phase_name": group.get("phase_name"),
                            "competition_name":
                                group.get("competition_name")})
                    if len(self._reported_matches) > 500:
                        self._reported_matches = set(
                            list(self._reported_matches)[-250:])
                except Exception:
                    pass
            else:
                failures = self._consecutive_failures.get(group_id, 0) + 1
                self._consecutive_failures[group_id] = failures
                if failures >= FAILURE_ISSUE_THRESHOLD:
                    self._issue(group, "refresh_failed",
                                self._group_placeholders(group))
            await self._mark("groups", status if status in ("ok", "partial") else "failed")
            if status in ("ok", "partial"):
                if self._players_enabled and response.get("roster_records_written", 0):
                    # Revisit changed rosters promptly. Unchanged player
                    # snapshots are still skipped by the paced bootstrap.
                    async with self._player_lock:
                        current = await self._read_state()
                        completed = current.get("bootstrap_completed_groups", [])
                        if group_id in completed:
                            await self._save_state({"bootstrap_completed_groups": [
                                value for value in completed if value != group_id]})
                self.request_bootstrap()
        except Exception:
            # Never leak service errors, IDs or player details into HA state.
            # The archive retains the last successful snapshot.
            failures = self._consecutive_failures.get(group_id, 0) + 1
            self._consecutive_failures[group_id] = failures
            if failures >= FAILURE_ISSUE_THRESHOLD:
                self._issue(group, "refresh_failed",
                            self._group_placeholders(group))
            await self._mark("groups", "failed")
            return

    async def _run_players(self):
        async with self._player_lock:
            if self._stopped:
                return
            try:
                await self._run_players_impl()
            except Exception:
                # FBM failures are contained and never disclose player data.
                await self._mark("players", "failed")

    @staticmethod
    def _bootstrap_priority(archive, groups):
        """Select group with the most missing player snapshots."""
        best_id, best_missing = None, 0
        for group in groups:
            identity = {k: group[k] for k in ("season_id", "phase_id", "group_id")}
            identity["season_verified"] = True
            standings = archive.latest(identity, "standings")
            rows = (standings or {}).get("payload", {}).get("clasificacion", [])
            missing = 0
            for team in rows[:20]:
                team_id = team.get("id") if type(team) is dict else None
                if type(team_id) is not str:
                    continue
                roster = archive.latest(identity, "roster", team_id)
                for player in (roster or {}).get("payload", {}).get("jugadores", [])[:100]:
                    if type(player) is not dict or type(player.get("id")) is not str:
                        continue
                    if player.get("partidos_jugados") == 0:
                        continue
                    stats = archive.latest(identity, "player_stats", player["id"])
                    games = (stats or {}).get("payload", {}).get("partidos")
                    appearances = player.get("partidos_jugados")
                    if stats is None or (type(appearances) is int
                            and appearances > 0 and (
                                type(games) is not list
                                or len({m.get("id_partido") for m in games
                                        if type(m) is dict and
                                        type(m.get("id_partido")) is str}) < appearances
                                or any(type(m) is not dict or
                                       type(m.get("puntos")) is not int
                                       for m in games))):
                        missing += 1
            if missing > best_missing:
                best_id, best_missing = group["group_id"], missing
        return best_id

    @staticmethod
    def _pending_player_snapshots(archive, groups):
        """True if any followed group has missing or incomplete player snapshots."""
        return CompetitionAutoUpdater._bootstrap_priority(archive, groups) is not None

    async def _run_players_impl(self):
        archive, groups = await self._archive_and_groups()
        if not groups:
            await self._mark("players", "no_followed_groups")
            return
        state = await self._read_state()
        cursor = state.get("players", {})
        if type(cursor) is not dict:
            cursor = {}
        # A newly followed group must not wait behind a stale cursor or
        # the 24-hour rest period. Store only official group identifiers.
        followed_ids = sorted(g["group_id"] for g in groups)
        previous_ids = state.get("player_followed_groups")
        if previous_ids != followed_ids:
            # On upgrade from b26 there is no followed-group fingerprint.
            # Reset even then: otherwise a pre-upgrade 24h cooldown can
            # postpone bootstrap of a newly followed competition.
            cursor = {}
            await self._save_state({"player_followed_groups": followed_ids,
                                    "players": cursor})
        last = cursor.get("cycle_finished_at")
        if type(last) is str:
            try:
                completed = datetime.fromisoformat(last)
                if completed.tzinfo:
                    # Incomplete official snapshots require another bounded pass.
                    # Fully covered groups retain the daily quiet period.
                    coverage = await self.hass.async_add_executor_job(
                        self._pending_player_snapshots, archive, groups)
                    delay = (PLAYER_PENDING_RECHECK_DELAY if coverage
                             else PLAYER_CYCLE_DELAY)
                    if datetime.now(timezone.utc) - completed < delay:
                        return
            except ValueError:
                pass
        priority_id = cursor.get("priority_group_id")
        if type(priority_id) is not str or priority_id not in {
                g["group_id"] for g in groups}:
            priority_id = None
        if (priority_id is None and int(cursor.get("group_index", 0)) == 0
                and int(cursor.get("team_index", 0)) == 0
                and int(cursor.get("offset", 0)) == 0):
            priority_id = await self.hass.async_add_executor_job(
                self._bootstrap_priority, archive, groups)
        if priority_id:
            groups = sorted(groups, key=lambda g: g["group_id"] != priority_id)
        group_index = int(cursor.get("group_index", 0)) % len(groups)
        selected = groups[group_index]
        identity = {**{k: selected[k] for k in
                      ("season_id", "phase_id", "group_id")},
                    "season_verified": True}
        # Only already archived rosters; no automatic mass enrollment.
        standing = await self.hass.async_add_executor_job(
            archive.latest, identity, "standings")
        rows = (standing or {}).get("payload", {}).get("clasificacion", [])
        team_ids = [row.get("id") for row in rows if type(row) is dict
                    and type(row.get("id")) is str][:20]
        if not team_ids:
            # Keep other competitions moving even when this group cannot
            # enumerate its teams yet. Revisit it on the next pass.
            next_group = (group_index + 1) % len(groups)
            await self._save_state({"players": {
                "group_index": next_group, "team_index": 0, "offset": 0,
                "priority_group_id": priority_id}})
            await self._mark("players", "no_standings")
            return
        team_index = int(cursor.get("team_index", 0)) % len(team_ids)
        offset = max(0, int(cursor.get("offset", 0)))
        starting_cycle = group_index == 0 and team_index == 0 and offset == 0
        if starting_cycle and "full_recheck" not in cursor:
            last_full = state.get("player_full_recheck_at")
            try:
                stamp = datetime.fromisoformat(last_full) if type(last_full) is str else None
                full_due = (stamp is None or stamp.tzinfo is None
                    or datetime.now(timezone.utc) - stamp >= PLAYER_FULL_RECHECK_INTERVAL)
            except ValueError:
                full_due = True
            cursor["full_recheck"] = full_due
        full_recheck = cursor.get("full_recheck") is True
        if self._stopped:
            return
        response = await sync_player_stats_batch(
            self.client, archive, identity, team_ids[team_index],
            offset=offset, limit=5, force_recheck=full_recheck)
        if response.get("status") not in ("ok", "partial", "no_roster"):
            await self._mark("players", "failed")
            return
        # Retry a partial batch once at the next scheduled tick. Keep
        # counters only: the private cursor contains no player identity.
        # The second failure advances as usual, so a bad official record
        # cannot block other teams or followed competitions indefinitely.
        attempt = int(cursor.get("retry_attempt", 0))
        should_retry = (
            response.get("status") == "partial"
            and type(response.get("errors")) is int
            and response["errors"] > 0
            and attempt == 0
        )
        if should_retry:
            await self._save_state({"players": {
                "group_index": group_index,
                "team_index": team_index,
                "offset": offset,
                "retry_attempt": 1, "full_recheck": full_recheck,
                "priority_group_id": priority_id}})
            await self._mark("players", "partial", {
                **response, "retry_pending": 1})
            return
        if response.get("next_offset") is not None:
            cursor = {"group_index": group_index,
                      "team_index": team_index,
                      "offset": response["next_offset"], "full_recheck": full_recheck,
                      "priority_group_id": priority_id}
        elif team_index + 1 < len(team_ids):
            cursor = {"group_index": group_index,
                      "team_index": team_index + 1, "offset": 0,
                      "full_recheck": full_recheck,
                      "priority_group_id": priority_id}
        elif group_index + 1 < len(groups):
            cursor = {"group_index": group_index + 1,
                      "team_index": 0, "offset": 0,
                      "full_recheck": full_recheck,
                      "priority_group_id": priority_id}
        else:
            cursor = {"group_index": 0, "team_index": 0, "offset": 0,
                      "cycle_finished_at": datetime.now(timezone.utc).isoformat()}
        if "cycle_finished_at" in cursor and full_recheck:
            await self._save_state({
                "player_full_recheck_at": cursor["cycle_finished_at"]})
        # The bounded cursor advances across all followed groups; unchanged
        # player records are skipped by sync_player_stats_batch.  This lowers
        # the cost of a 30-minute pass while preserving the 5-player cap.
        await self._save_state({"players": cursor})
        await self._mark("players", response["status"], {
            **response, "retry_pending": 0})
