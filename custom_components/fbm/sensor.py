"""One small Home Assistant summary sensor per FBM config entry.

The MCP can read the sensor as a normal HA entity. Large team/player/match
datasets stay in local SQLite and admin-only WebSocket queries.
No FBM network access and no database creation during startup.
"""
from __future__ import annotations

from datetime import date, datetime, time, timedelta, timezone
from zoneinfo import ZoneInfo
from pathlib import Path
from urllib.parse import quote
import json
import sqlite3

from homeassistant.components.sensor import SensorEntity
from homeassistant.core import HomeAssistant
from homeassistant.config_entries import ConfigEntry

from .const import DOMAIN
from .competition_coverage import read_coverage
from .team_matches import (anchor_team_name, next_match, position_deltas,
                           standings_by_round)

SCAN_INTERVAL = timedelta(minutes=5)


async def async_setup_entry(
    hass: HomeAssistant, entry: ConfigEntry, async_add_entities
) -> None:
    async_add_entities([FBMCompetitionsSensor(hass, entry)], True)
    # One next-match sensor per followed group, added as groups appear.
    known = set()

    async def _discover() -> None:
        data = hass.data.get(DOMAIN, {}).get(entry.entry_id)
        if not isinstance(data, dict):
            return
        try:
            summary = await hass.async_add_executor_job(
                _read_competition_summary, data["competitions_sqlite_path"])
        except Exception:
            return
        new = []
        for group in summary["groups"]:
            key = (group["season_id"], group["phase_id"], group["group_id"])
            if key not in known:
                known.add(key)
                new.append(FBMNextMatchSensor(hass, entry, key))
        if new:
            async_add_entities(new, True)

    from homeassistant.helpers.dispatcher import async_dispatcher_connect
    from homeassistant.core import callback

    @callback
    def _on_refresh() -> None:
        hass.async_create_task(_discover())

    entry.async_on_unload(async_dispatcher_connect(
        hass, f"fbm_competitions_refresh_{entry.entry_id}", _on_refresh))
    hass.async_create_task(_discover())


def _round_status(fixtures: list[dict], today: date) -> dict:
    """Summarize the calendar without treating an isolated makeup as a round."""
    rounds: dict[int, list[tuple[date | None, str | None]]] = {}
    for fixture in fixtures:
        if not isinstance(fixture, dict):
            continue
        number = fixture.get("jornada")
        if isinstance(number, str) and number.isdecimal() and len(number) < 5:
            number = int(number)
        if type(number) is not int or number < 1:
            continue
        value = fixture.get("fecha")
        played_on = None
        if isinstance(value, str):
            try:
                played_on = (datetime.strptime(value, "%d/%m/%Y").date()
                             if "/" in value else date.fromisoformat(value))
            except ValueError:
                pass
        rounds.setdefault(number, []).append((played_on, fixture.get("estado")))

    active, completed, upcoming = [], [], []
    for number, games in rounds.items():
        dates = sorted(day for day, state in games if day and state not in
                       ("postponed", "cancelled", "canceled"))
        if not dates:
            continue
        # Pick the date with most games, breaking ties towards the earlier date.
        # A split weekend counts as one round; isolated dates elsewhere do not.
        peak = min(set(dates), key=lambda day: (-dates.count(day), day))
        window = [day for day in dates if abs((day - peak).days) <= 2]
        if min(window) <= today <= max(window):
            active.append((abs((today - peak).days), -number, number))
        if max(dates) <= today and all(
            state in ("finished", "cancelled", "canceled") for _, state in games
        ):
            completed.append(number)
        if min(window) > today:
            upcoming.append((min(window), number))
    return {
        "current": min(active)[2] if active else None,
        "last_completed": max(completed) if completed else None,
        "next": min(upcoming)[1] if upcoming else None,
    }


def _upcoming_fixtures(fixtures: list[dict], now: datetime, *, past: bool = False) -> list[dict]:
    today = now.date()
    window = timedelta(days=60)
    states = ("finished",) if past else ("scheduled", "unknown")
    candidates = {}
    for match in fixtures:
        if match.get("estado") not in states:
            continue
        match_id, day, hour = (match.get(key) for key in ("id", "fecha", "hora"))
        if not isinstance(match_id, str) or not match_id or not isinstance(day, str):
            continue
        try:
            day = (datetime.strptime(day, "%d/%m/%Y").date()
                   if "/" in day else date.fromisoformat(day))
        except ValueError:
            continue
        if not (today - window <= day <= today if past else today <= day <= today + window):
            continue
        try:
            clock = time.fromisoformat(hour.strip()) if isinstance(hour, str) else None
            if clock is not None and clock.tzinfo is not None:
                clock = None
        except ValueError:
            try:
                clock = datetime.strptime(hour.strip(), "%H:%M").time()
            except ValueError:
                clock = None
        if clock is None:
            utc = match.get("fecha_hora_utc")
            if isinstance(utc, str) and ("T" in utc or " " in utc):
                try:
                    stamp = datetime.fromisoformat(utc.strip())
                    madrid = ZoneInfo("Europe/Madrid")
                    local = (stamp if stamp.tzinfo else stamp.replace(tzinfo=timezone.utc)).astimezone(madrid)
                    if local.date() == day:
                        clock = local.time()
                except ValueError:
                    pass
        if not past and day == today and clock is not None and clock < now.time().replace(second=0, microsecond=0):
            continue
        if any(not isinstance(match.get(side), str) or not match[side]
               for side in ("local", "visitante")):
            continue
        candidates[match_id] = {
            **{key: match[key] for key in ("id", "local", "visitante", "campo", "direccion")
               if isinstance(match.get(key), str)},
            "jornada": match.get("jornada"),
            "marcador": match.get("marcador") if past else None,
            "fecha": day.isoformat(),
            "hora": clock.strftime("%H:%M") if clock is not None else None,
        }
    return sorted(candidates.values(),
                  key=lambda match: (match["fecha"], match["hora"] or "24:00", match["id"]), reverse=past)[:60]


def _latest_round_results(matches: list[dict]) -> list[dict]:
    """Return the published scores from the highest numbered archived round."""
    scored = []
    for match in matches:
        score = match.get("marcador")
        if (match.get("estado") != "finished" or not isinstance(score, dict)
                or any(type(score.get(side)) is not int for side in ("local", "visitante"))):
            continue
        round_number = match.get("jornada")
        if isinstance(round_number, str) and round_number.isdecimal() and len(round_number) < 5:
            round_number = int(round_number)
        row = {key: match.get(key) for key in ("local", "visitante", "fecha")}
        if isinstance(match.get("id"), str) and match["id"]:
            row["id"] = match["id"]
        row["marcador"] = {"local": score["local"], "visitante": score["visitante"]}
        if type(round_number) is int and round_number > 0:
            row["jornada"] = round_number
        scored.append(row)

    latest = max((row.get("jornada", 0) for row in scored), default=0)
    if latest:
        return [row for row in scored if row.get("jornada") == latest]

    # Older archive rows may have no matchday. Use their latest dated results.
    def date_key(row):
        value = row.get("fecha")
        if isinstance(value, str):
            try:
                return (datetime.strptime(value, "%d/%m/%Y").date()
                        if "/" in value else date.fromisoformat(value))
            except ValueError:
                pass
        return date.min

    newest = max(map(date_key, scored), default=date.min)
    return [row for row in scored if newest != date.min and date_key(row) == newest]


def _read_competition_summary(path: str) -> dict:
    """Read existing SQLite in mode=ro; no migrations or file writes."""
    if not Path(path).is_file():
        return {"count": 0, "groups": []}
    uri = "file:" + quote(str(Path(path).resolve()), safe="/") + "?mode=ro"
    now = datetime.now(ZoneInfo("Europe/Madrid"))
    today = now.date()
    with sqlite3.connect(uri, uri=True) as db:
        columns = {row[1] for row in db.execute("PRAGMA table_info(competitions)")}
        competition = "competition_name" if "competition_name" in columns else "''"
        anchor = "anchor_team_id" if "anchor_team_id" in columns else "''"
        groups = db.execute(
            f"""SELECT season, phase, group_id, phase_name, group_name,
                       team_name, {competition}, {anchor} FROM competitions
               WHERE followed=1 ORDER BY season, phase, group_id LIMIT 51"""
        ).fetchall()
        if len(groups) > 50:
            raise ValueError("Demasiadas competiciones seguidas")
        result = []
        for season, phase, group_id, phase_name, group_name, team_name, competition_name, anchor_team_id in groups:
            snapshots = []
            for source in ("standings", "fixtures"):
                record = db.execute(
                    """SELECT observed_at, payload FROM snapshots WHERE
                       season=? AND phase=? AND group_id=?
                       AND source=? AND subject=''
                       ORDER BY observed_at DESC LIMIT 1""",
                    (season, phase, group_id, source),
                ).fetchone()
                snapshots.append(record)
            standings, fixtures = snapshots
            count_teams = (len(json.loads(standings[1])["clasificacion"])
                           if standings else None)
            fixtures_payload = json.loads(fixtures[1]) if fixtures else {}
            matches = fixtures_payload.get("partidos") or []
            # Archived crest map (team name -> crest). Only bounded
            # https URLs go into state attributes; inline data-URI
            # crests stay in the websocket archive payload, too bulky
            # for the sensor. Cards merge both sources.
            archived_crests = fixtures_payload.get("escudos")
            if not isinstance(archived_crests, dict):
                archived_crests = {}
            count_matches = len(matches) if fixtures else None
            # Compact, public sporting information for HA/MCP state reads.
            # No rosters, player IDs, photos or raw FBM response fields.
            ranking = []
            if standings:
                for item in json.loads(standings[1])["clasificacion"][:20]:
                    if type(item) is not dict:
                        continue
                    ranking.append({
                        key: item[key] for key in (
                            "id", "equipo", "posicion", "jugados",
                            "ganados", "perdidos", "puntos", "escudo"
                        ) if key in item and type(item[key]) in (str, int)
                    })
            # Position arrows: compare with the previous comparable
            # archived standings snapshot (lower max games played).
            if standings:
                history_rows = db.execute(
                    """SELECT payload FROM snapshots WHERE
                       season=? AND phase=? AND group_id=?
                       AND source='standings' AND subject=''
                       ORDER BY observed_at DESC LIMIT 12 OFFSET 1""",
                    (season, phase, group_id)).fetchall()
                history = []
                for (payload,) in history_rows:
                    try:
                        history.append(json.loads(payload)["clasificacion"])
                    except (ValueError, KeyError, TypeError):
                        continue
                deltas = position_deltas(
                    json.loads(standings[1])["clasificacion"], history)
                for row in ranking:
                    delta = deltas.get(str(row.get("id")))
                    if delta:
                        row["delta_posicion"] = delta
            recent_results = _latest_round_results(matches)
            followed_team = anchor_team_name(
                {"anchor_team_id": anchor_team_id, "team_name": team_name},
                ranking)
            upcoming_match = next_match(matches, followed_team, now)
            if upcoming_match:
                for side in ("local", "visitante"):
                    if upcoming_match.get(f"img_{side}"):
                        continue
                    crest = archived_crests.get(upcoming_match.get(side))
                    if (isinstance(crest, str)
                            and crest.startswith("https://")
                            and len(crest) <= 1024):
                        upcoming_match[f"img_{side}"] = crest
            result.append({
                "season_id": season, "phase_id": phase, "group_id": group_id,
                "phase_name": phase_name, "group_name": group_name,
                "team_name": team_name, "followed_team": followed_team,
                "competition_name": competition_name,
                "teams": count_teams, "matches": count_matches,
                "standings_at": standings[0] if standings else None,
                "fixtures_at": fixtures[0] if fixtures else None,
                "ranking": ranking,
                "ranking_by_round": standings_by_round(matches, ranking),
                "recent_results": recent_results,
                "upcoming": _upcoming_fixtures(matches, now),
                "past_fixtures": _upcoming_fixtures(matches, now, past=True),
                "round_status": _round_status(matches, today),
                "next_match": upcoming_match,
                "_anchor_team_name": followed_team,
            })
    return {"count": len(groups), "groups": result}


class FBMCompetitionsSensor(SensorEntity):
    """Summarizes followed groups, without storing bulky HA attributes."""

    _attr_has_entity_name = True
    _attr_name = "Competiciones"
    _attr_icon = "mdi:basketball"
    _attr_native_value = 0

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry):
        self.hass = hass
        self._entry_id = entry.entry_id
        self._attr_unique_id = f"fbm_{entry.entry_id}_competitions"
        self._attr_extra_state_attributes = {"groups": []}

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        from homeassistant.helpers.dispatcher import async_dispatcher_connect
        from homeassistant.core import callback

        @callback
        def on_refresh() -> None:
            self.async_schedule_update_ha_state(True)

        self.async_on_remove(async_dispatcher_connect(
            self.hass, f"fbm_competitions_refresh_{self._entry_id}", on_refresh))

    async def async_update(self) -> None:
        entry = self.hass.data.get(DOMAIN, {}).get(self._entry_id)
        if not isinstance(entry, dict):
            self._attr_available = False
            return
        try:
            summary = await self.hass.async_add_executor_job(
                _read_competition_summary,
                entry["competitions_sqlite_path"],
            )
        except (OSError, ValueError, KeyError, sqlite3.Error):
            self._attr_available = False
            return
        try:
            coverage = await self.hass.async_add_executor_job(
                read_coverage, entry["competitions_sqlite_path"])
        except (OSError, ValueError, KeyError, sqlite3.Error, TypeError):
            coverage = {"groups": [], "totals": {}, "status": "unavailable"}
        self._attr_available = True
        self._attr_native_value = summary["count"]
        # Keep the exposed state deliberately bounded. The actual roster,
        # fixtures and full analysis remain in the archive.
        auto_groups, auto_players = entry.get("auto_sync_flags", (False, False))
        updater = entry.get("auto_updater")
        health = updater.health if updater is not None else {}
        checked = updater.group_checked_at if updater is not None else {}
        for group in summary["groups"]:
            group["last_checked_at"] = checked.get(group["group_id"])
            group.pop("_anchor_team_name", None)
        self._attr_extra_state_attributes = {
            "groups": summary["groups"],
            "coverage": coverage,
            "automatic_refresh": {
                "groups_enabled": auto_groups,
                "players_enabled": auto_players,
                "groups": dict(health.get("groups", {})),
                "players": dict(health.get("players", {})),
            },
        }


class FBMNextMatchSensor(SensorEntity):
    """Next scheduled match of the followed team of one group.

    State is the local start time (device_class timestamp); attributes
    carry opponent, venue and a Google Maps link when known. Data comes
    only from the local archive: no extra FBM downloads.
    """

    _attr_has_entity_name = True
    _attr_icon = "mdi:basketball-hoop-outline"
    _attr_device_class = "timestamp"

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, key: tuple):
        self.hass = hass
        self._entry_id = entry.entry_id
        self._key = key
        season, phase, group_id = key
        self._attr_unique_id = (
            f"fbm_{entry.entry_id}_{season}_{phase}_{group_id}_next_match")
        self._attr_name = "Próximo partido"
        self._attr_native_value = None
        self._attr_extra_state_attributes = {}

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        from homeassistant.helpers.dispatcher import async_dispatcher_connect
        from homeassistant.core import callback

        @callback
        def on_refresh() -> None:
            self.async_schedule_update_ha_state(True)

        self.async_on_remove(async_dispatcher_connect(
            self.hass, f"fbm_competitions_refresh_{self._entry_id}",
            on_refresh))

    async def async_update(self) -> None:
        entry = self.hass.data.get(DOMAIN, {}).get(self._entry_id)
        if not isinstance(entry, dict):
            self._attr_available = False
            return
        try:
            summary = await self.hass.async_add_executor_job(
                _read_competition_summary,
                entry["competitions_sqlite_path"])
        except (OSError, ValueError, KeyError, sqlite3.Error):
            self._attr_available = False
            return
        group = next((g for g in summary["groups"]
                      if (g["season_id"], g["phase_id"], g["group_id"])
                      == self._key), None)
        if group is None:
            self._attr_available = False
            return
        self._attr_available = True
        team = group.get("_anchor_team_name") or group.get("team_name")
        if team:
            self._attr_name = f"Próximo partido · {team}"
        match = group.get("next_match")
        if not match:
            self._attr_native_value = None
            self._attr_extra_state_attributes = {
                "team": team, "group_name": group.get("group_name"),
                "phase_name": group.get("phase_name"),
                "competition_name": group.get("competition_name")}
            return
        start = match.get("start")
        self._attr_native_value = (
            datetime.fromisoformat(start) if start else None)
        self._attr_extra_state_attributes = {
            **match,
            "group_name": group.get("group_name"),
            "phase_name": group.get("phase_name"),
            "competition_name": group.get("competition_name")}
