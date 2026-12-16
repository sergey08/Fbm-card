"""Offline checks for opt-in HA scheduler, persisted cursors and clean unload."""
import asyncio
import importlib.util
from pathlib import Path
import sys
import sqlite3
import tempfile
import types
import unittest
from unittest.mock import AsyncMock, patch

ROOT=Path(__file__).resolve().parents[1]/"custom_components"/"fbm"
PKG="test_competition_auto_package"
pkg=types.ModuleType(PKG)
pkg.__path__=[str(ROOT)]
sys.modules[PKG]=pkg

core_name="homeassistant.core"
core_mod=sys.modules.setdefault(core_name,types.ModuleType(core_name))
def callback(fn):
    fn.__ha_callback=True
    return fn
core_mod.callback=callback

event_name="homeassistant.helpers.event"
event_mod=sys.modules.setdefault(event_name,types.ModuleType(event_name))
listeners=[]
def track(hass, callback, interval):
    record={"callback":callback,"interval":interval,"cancelled":False}
    listeners.append(record)
    def cancel():
        record["cancelled"]=True
    return cancel
event_mod.async_track_time_interval=track

dispatcher_name="homeassistant.helpers.dispatcher"
dispatcher_mod=sys.modules.setdefault(dispatcher_name,types.ModuleType(dispatcher_name))
dispatched=[]
def send(hass, signal):
    dispatched.append(signal)
dispatcher_mod.async_dispatcher_send=send

store_name="homeassistant.helpers.storage"
store_mod=sys.modules.setdefault(store_name,types.ModuleType(store_name))
stored={}
class Store:
    def __init__(self,hass,version,key,**kwargs):
        self.key=key
    async def async_load(self):
        return stored.get(self.key)
    async def async_save(self,value):
        stored[self.key]=dict(value)
store_mod.Store=Store

def import_part(name):
    spec=importlib.util.spec_from_file_location(
        PKG+"."+name,ROOT/(name+".py"))
    mod=importlib.util.module_from_spec(spec)
    sys.modules[spec.name]=mod
    spec.loader.exec_module(mod)
    return mod

issue_name="homeassistant.helpers.issue_registry"
issue_mod=types.ModuleType(issue_name)
created_issues=[]; deleted_issues=[]
class _Severity:
    WARNING="warning"
issue_mod.IssueSeverity=_Severity
issue_mod.async_create_issue=lambda hass,domain,issue_id,**kw: created_issues.append((domain,issue_id,kw))
issue_mod.async_delete_issue=lambda hass,domain,issue_id: deleted_issues.append((domain,issue_id))
sys.modules[issue_name]=issue_mod
helpers_mod=sys.modules.setdefault(
    "homeassistant.helpers",types.ModuleType("homeassistant.helpers"))
helpers_mod.issue_registry=issue_mod

Archive=import_part("competition_archive").CompetitionArchive
import_part("competition_sync")
import_part("competition_player_stats")
mod=import_part("competition_auto_sync")
IDENT={"season_verified":True,"season_id":"26/27",
       "phase_id":"phase","group_id":"group"}

class Hass:
    async def async_add_executor_job(self,fn,*args):
        return fn(*args)
    def async_create_task(self,coro):
        return asyncio.create_task(coro)
    def async_create_background_task(self, coro, name):
        return asyncio.create_task(coro, name=name)

class FakeClient:
    pass

class RepairIssueTests(unittest.TestCase):
    def test_issue_created_once_per_group_and_cleared(self):
        created_issues.clear(); deleted_issues.clear()
        updater=mod.CompetitionAutoUpdater(
            Hass(),"entry",FakeClient(),"/tmp/x.sqlite",Archive)
        group={"group_id":"group","team_name":"Pinto",
               "group_name":"Grupo 16","phase_name":"PRIMERA FASE"}
        updater._issue(group,"competition_changed",
                       updater._group_placeholders(group))
        self.assertEqual(len(created_issues),1)
        domain,issue_id,kwargs=created_issues[0]
        self.assertEqual(domain,"fbm")
        self.assertEqual(issue_id,"entry_competition_changed_group")
        self.assertEqual(kwargs["translation_key"],"competition_changed")
        self.assertEqual(kwargs["translation_placeholders"]["team"],"Pinto")
        updater._clear_issues(group)
        self.assertEqual(len(deleted_issues),3)
        self.assertEqual(mod.FAILURE_ISSUE_THRESHOLD,3)

class AutoTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        listeners.clear()
        stored.clear()
        self.temp=tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.path=str(Path(self.temp.name)/"comp.sqlite")
        archive=Archive(self.path)
        archive.follow(IDENT,"anchor")
        archive.record(IDENT,"standings",{"clasificacion":[
            {"id":"a","equipo":"A"},{"id":"b","equipo":"B"}]})
        self.hass=Hass()
        self.updater=mod.CompetitionAutoUpdater(
            self.hass,"test",FakeClient(),self.path,Archive)

    def bootstrap_rosters(self, size=7):
        archive = Archive(self.path)
        for team in ("a", "b"):
            archive.record(IDENT, "roster", {"jugadores": [
                {"id": f"{team}-{index}", "partidos_jugados": 1}
                for index in range(size)]}, subject=team)
        return archive

    async def test_initial_download_runs_all_teams_without_maintenance_wait(self):
        archive = self.bootstrap_rosters()
        self.updater.client.async_player_statistics = AsyncMock(
            side_effect=lambda player, team: {
                "jugador": player, "equipo": team,
                "globales": {"estadisticas": {"puntos_totales": 4}},
                "partidos": {"partidos": [{"id_partido": "match", "puntos": 4}]}})
        await self.updater._save_state({"players": {"offset": 3},
                                        "group_index": 1})
        real_batch = mod.sync_player_stats_batch
        with patch.object(mod, "sync_player_stats_batch", wraps=real_batch) as batch:
            with patch.object(mod.asyncio, "sleep", new_callable=AsyncMock) as sleep:
                await self.updater.async_start(True, True)
                await self.updater._bootstrap_task
        self.assertEqual(self.updater.client.async_player_statistics.await_count, 14)
        self.assertEqual([call.kwargs["offset"] for call in batch.await_args_list],
                         [0, 5, 0, 5])
        self.assertTrue(all(call.kwargs["limit"] == 5 for call in batch.await_args_list))
        self.assertIn(mod.BOOTSTRAP_BATCH_PAUSE,
                      [call.args[0] for call in sleep.await_args_list])
        for team in ("a", "b"):
            for index in range(7):
                self.assertIsNotNone(archive.latest(IDENT, "player_stats", f"{team}-{index}"))
        state = await self.updater._read_state()
        self.assertEqual(state["players"], {"offset": 3})
        self.assertEqual(state["group_index"], 1)
        self.assertEqual(state["bootstrap_completed_groups"], ["group"])
        await self.updater.async_stop()

    async def test_initial_download_resumes_saved_batch_after_restart(self):
        self.bootstrap_rosters()
        await self.updater._save_state({"bootstrap": {
            "group_id": "group", "team_index": 1, "offset": 5}})
        restarted = mod.CompetitionAutoUpdater(
            self.hass, "test", FakeClient(), self.path, Archive)
        with patch.object(mod, "sync_player_stats_batch", new_callable=AsyncMock) as batch:
            batch.return_value = {"status": "ok", "next_offset": None}
            with patch.object(mod.asyncio, "sleep", new_callable=AsyncMock):
                await restarted._run_bootstrap()
        self.assertEqual(batch.await_count, 1)
        self.assertEqual(batch.await_args.args[3], "b")
        self.assertEqual(batch.await_args.kwargs["offset"], 5)

    async def test_initial_errors_back_off_retry_once_and_allow_next_team(self):
        self.bootstrap_rosters(size=1)
        with patch.object(mod, "sync_player_stats_batch", new_callable=AsyncMock) as batch:
            batch.side_effect = [
                {"status": "partial", "errors": 1, "next_offset": None},
                {"status": "partial", "errors": 1, "next_offset": None},
                {"status": "ok", "errors": 0, "next_offset": None}]
            with patch.object(mod.asyncio, "sleep", new_callable=AsyncMock) as sleep:
                await self.updater._run_bootstrap()
        self.assertEqual([call.args[3] for call in batch.await_args_list], ["a", "a", "b"])
        self.assertEqual([call.args[0] for call in sleep.await_args_list], [10, 20, 2])
        # Incomplete source data remain eligible for normal retry cycles,
        # rather than making the initial worker spin indefinitely.
        with patch.object(mod, "sync_player_stats_batch", new_callable=AsyncMock) as batch:
            await self.updater._run_bootstrap()
            batch.assert_not_awaited()

    async def test_initial_retry_delay_survives_restart(self):
        from datetime import datetime, timedelta, timezone
        self.bootstrap_rosters(size=1)
        await self.updater._save_state({"bootstrap": {
            "group_id": "group", "team_index": 1, "offset": 0,
            "retry_attempt": 1, "failures": 1,
            "retry_at": (datetime.now(timezone.utc) + timedelta(seconds=20)).isoformat()}})
        with patch.object(mod, "sync_player_stats_batch", new_callable=AsyncMock) as batch:
            batch.return_value = {"status": "ok", "next_offset": None}
            with patch.object(mod.asyncio, "sleep", new_callable=AsyncMock) as sleep:
                await self.updater._run_bootstrap()
        self.assertGreater(sleep.await_args_list[0].args[0], 15)
        self.assertEqual(batch.await_args.args[3], "b")

    async def test_unfollow_during_initial_pause_stops_requests(self):
        archive = self.bootstrap_rosters()
        async def unfollow(_delay):
            archive.unfollow(IDENT)
        with patch.object(mod, "sync_player_stats_batch", new_callable=AsyncMock) as batch:
            batch.return_value = {"status": "ok", "next_offset": 5}
            with patch.object(mod.asyncio, "sleep", side_effect=unfollow):
                await self.updater._run_bootstrap()
        self.assertEqual(batch.await_count, 1)

    async def test_unload_cancels_initial_download_at_committed_cursor(self):
        self.bootstrap_rosters()
        paused = asyncio.Event()
        async def wait(_delay):
            paused.set()
            await asyncio.Event().wait()
        with patch.object(mod, "sync_player_stats_batch", new_callable=AsyncMock) as batch:
            batch.return_value = {"status": "ok", "next_offset": 5}
            with patch.object(mod.asyncio, "sleep", side_effect=wait):
                await self.updater.async_start(True, True)
                await asyncio.wait_for(paused.wait(), timeout=2)
                self.updater.request_bootstrap()
                self.updater._player_tick(None)
                self.assertEqual(len(self.updater._tasks), 1)
                await self.updater.async_stop()
        cursor = (await self.updater._read_state())["bootstrap"]
        self.assertEqual(cursor["offset"], 5)
        self.assertTrue(self.updater._bootstrap_task.cancelled())

    async def test_disabled_initial_download_waits_for_explicit_enable(self):
        self.bootstrap_rosters()
        await self.updater.async_start(True, False)
        self.updater.request_bootstrap()
        self.assertIsNone(self.updater._bootstrap_task)
        await self.updater.async_stop()

    async def test_missing_fixtures_bootstrap_ignores_stale_check_timestamp(self):
        from datetime import datetime, timezone
        await self.updater._save_state({
            "group_checked_at": {"group": datetime.now(timezone.utc).isoformat()}})
        with patch.object(mod, "sync_group", new_callable=AsyncMock) as sync:
            sync.return_value = {"status": "ok"}
            await self.updater._run_group()
            self.assertEqual(sync.await_count, 1)
            self.assertEqual(sync.await_args.args[2], "anchor")

    async def test_group_without_standings_does_not_block_other_groups(self):
        archive = Archive(self.path)
        archive.follow({**IDENT, "group_id": "aaa-missing"}, "missing")
        with patch.object(mod, "sync_player_stats_batch",
                          new_callable=AsyncMock) as sync:
            sync.return_value = {"status": "ok", "next_offset": None}
            await self.updater._run_players()
            self.assertEqual(self.updater.health["players"]["status"], "no_standings")
            sync.assert_not_awaited()
            restarted = mod.CompetitionAutoUpdater(
                self.hass, "test", FakeClient(), self.path, Archive)
            await restarted._run_players()
            self.assertEqual(sync.await_args.args[3], "a")

    async def test_bootstrap_prefers_group_with_missing_player_snapshots(self):
        archive = Archive(self.path)
        other = {**IDENT, "group_id": "group-new"}
        archive.follow(other, "anchor-new")
        archive.record(other, "standings", {"clasificacion": [
            {"id": "new-team", "equipo": "New"}]})
        archive.record(other, "roster", {"jugadores": [
            {"id": "new-player", "partidos_jugados": 1}]},
            subject="new-team")
        groups = archive.followed_with_anchor()
        chosen = mod.CompetitionAutoUpdater._bootstrap_priority(archive, groups)
        self.assertEqual(chosen, "group-new")
        with patch.object(mod, "sync_player_stats_batch",
                          new_callable=AsyncMock) as sync:
            sync.return_value = {"status": "ok", "processed": 1,
                                 "saved": 1, "errors": 0,
                                 "next_offset": None}
            await self.updater._run_players()
            self.assertEqual(sync.await_args.args[3], "new-team")
            cursor = stored[self.updater.storage.key]["players"]
            self.assertEqual(cursor["priority_group_id"], "group-new")
            await self.updater._run_players()
            self.assertEqual(sync.await_args.args[3], "a")

    async def test_pending_cycle_resumes_after_six_hours(self):
        from datetime import datetime, timedelta, timezone
        archive = Archive(self.path)
        archive.record(IDENT, "roster", {"jugadores": [
            {"id": "pending-player", "partidos_jugados": 1}]},
            subject="a")
        completed = (datetime.now(timezone.utc) -
                     timedelta(hours=7)).isoformat()
        await self.updater._save_state({
            "player_followed_groups": ["group"],
            "players": {"cycle_finished_at": completed,
                        "group_index": 0, "team_index": 0, "offset": 0}})
        with patch.object(mod, "sync_player_stats_batch",
                          new_callable=AsyncMock) as sync:
            sync.return_value = {"status": "ok", "processed": 1,
                                 "saved": 1, "errors": 0,
                                 "next_offset": None}
            await self.updater._run_players()
            self.assertEqual(sync.await_count, 1)

    async def test_pending_cycle_waits_before_six_hours(self):
        from datetime import datetime, timedelta, timezone
        archive = Archive(self.path)
        archive.record(IDENT, "roster", {"jugadores": [
            {"id": "pending-player", "partidos_jugados": 1}]},
            subject="a")
        completed = (datetime.now(timezone.utc) -
                     timedelta(hours=1)).isoformat()
        await self.updater._save_state({
            "player_followed_groups": ["group"],
            "players": {"cycle_finished_at": completed,
                        "group_index": 0, "team_index": 0, "offset": 0}})
        with patch.object(mod, "sync_player_stats_batch",
                          new_callable=AsyncMock) as sync:
            await self.updater._run_players()
            sync.assert_not_awaited()

    async def test_complete_cycle_keeps_daily_delay(self):
        from datetime import datetime, timedelta, timezone
        completed = (datetime.now(timezone.utc) -
                     timedelta(hours=7)).isoformat()
        await self.updater._save_state({
            "player_followed_groups": ["group"],
            "players": {"cycle_finished_at": completed,
                        "group_index": 0, "team_index": 0, "offset": 0}})
        with patch.object(mod, "sync_player_stats_batch",
                          new_callable=AsyncMock) as sync:
            await self.updater._run_players()
            sync.assert_not_awaited()

    async def test_unchanged_followed_groups_preserve_cooldown(self):
        await self.updater._save_state({
            "player_followed_groups": ["group"],
            "players": {"cycle_finished_at": "2099-01-01T00:00:00+00:00",
                        "group_index": 0, "team_index": 0, "offset": 0}})
        with patch.object(mod, "sync_player_stats_batch",
                          new_callable=AsyncMock) as sync:
            await self.updater._run_players()
            sync.assert_not_awaited()

    async def test_new_followed_group_interrupts_midcycle_cursor(self):
        archive = Archive(self.path)
        await self.updater._save_state({
            "player_followed_groups": ["group"],
            "players": {"group_index": 0, "team_index": 1, "offset": 3}})
        other = {**IDENT, "group_id": "group-new"}
        archive.follow(other, "anchor-new")
        archive.record(other, "standings", {"clasificacion": [
            {"id": "new-team", "equipo": "New"}]})
        archive.record(other, "roster", {"jugadores": [
            {"id": "new-player", "partidos_jugados": 1}]},
            subject="new-team")
        with patch.object(mod, "sync_player_stats_batch",
                          new_callable=AsyncMock) as sync:
            sync.return_value = {"status": "ok", "processed": 1,
                                 "saved": 1, "errors": 0,
                                 "next_offset": None}
            await self.updater._run_players()
            self.assertEqual(sync.await_args.args[3], "new-team")
            self.assertEqual(sync.await_args.kwargs["offset"], 0)

    async def test_upgrade_from_b26_resets_old_completed_cycle(self):
        archive = Archive(self.path)
        await self.updater._save_state({
            "players": {"cycle_finished_at": "2099-01-01T00:00:00+00:00",
                        "group_index": 0, "team_index": 0, "offset": 0}})
        with patch.object(mod, "sync_player_stats_batch",
                          new_callable=AsyncMock) as sync:
            sync.return_value = {"status": "ok", "processed": 1,
                                 "saved": 0, "errors": 0,
                                 "next_offset": None}
            await self.updater._run_players()
            self.assertEqual(sync.await_count, 1)
            self.assertEqual(stored[self.updater.storage.key][
                "player_followed_groups"], ["group"])

    async def test_new_followed_group_bypasses_completed_cycle_delay(self):
        archive = Archive(self.path)
        await self.updater._save_state({
            "player_followed_groups": ["group"],
            "players": {"cycle_finished_at":
                        "2099-01-01T00:00:00+00:00",
                        "group_index": 0, "team_index": 0, "offset": 0}})
        new_group = {**IDENT, "group_id": "group-new"}
        archive.follow(new_group, "anchor-new")
        archive.record(new_group, "standings", {"clasificacion": [
            {"id": "new-team", "equipo": "New"}]})
        archive.record(new_group, "roster", {"jugadores": [
            {"id": "new-player", "partidos_jugados": 1}]},
            subject="new-team")
        with patch.object(mod, "sync_player_stats_batch",
                          new_callable=AsyncMock) as sync:
            sync.return_value = {"status": "ok", "processed": 1,
                                 "saved": 1, "errors": 0,
                                 "next_offset": None}
            await self.updater._run_players()
            self.assertEqual(sync.await_count, 1)
            self.assertEqual(sync.await_args.args[3], "new-team")
            self.assertEqual(stored[self.updater.storage.key][
                "player_followed_groups"], ["group", "group-new"])

    async def test_bootstrap_counts_incomplete_cached_player_stats(self):
        archive = Archive(self.path)
        archive.record(IDENT, "roster", {"jugadores": [
            {"id": "p-incomplete", "partidos_jugados": 2}]},
            subject="a")
        archive.record(IDENT, "player_stats", {"partidos": [
            {"id_partido": "game1", "puntos": 4}], "globales": {}},
            subject="p-incomplete")
        chosen = mod.CompetitionAutoUpdater._bootstrap_priority(
            archive, archive.followed_with_anchor())
        self.assertEqual(chosen, "group")

    async def test_bootstrap_ignores_zero_appearance_players(self):
        archive = Archive(self.path)
        archive.record(IDENT, "roster", {"jugadores": [
            {"id": "zero", "partidos_jugados": 0}]}, subject="a")
        chosen = mod.CompetitionAutoUpdater._bootstrap_priority(
            archive, archive.followed_with_anchor())
        self.assertIsNone(chosen)

    async def test_mark_notifies_competition_sensor(self):
        await self.updater._mark("groups", "ok")
        self.assertEqual(dispatched[-1], "fbm_competitions_refresh_test")
        self.assertEqual(self.updater.health["groups"]["status"], "ok")
        self.assertIsNotNone(self.updater.health["groups"]["last_run"])

    async def test_player_coverage_counters_persist_and_restore(self):
        await self.updater._mark("players", "ok", {
            "processed": 5, "players_queried": 2,
            "players_zero_appearances": 1,
            "players_cached_complete": 2,
            "players_incomplete_cache": 1,
            "players_missing_points": 1,
            "private_player_name": "hidden"})
        current = self.updater.health["players"]
        self.assertEqual(current["players_queried"], 2)
        self.assertEqual(current["players_zero_appearances"], 1)
        self.assertEqual(current["players_cached_complete"], 2)
        self.assertEqual(current["players_missing_points"], 1)
        self.assertNotIn("private_player_name", current)
        restarted = mod.CompetitionAutoUpdater(
            self.hass, "test", FakeClient(), self.path, Archive)
        await restarted.async_start(False, False)
        self.assertEqual(restarted.health["players"]["players_queried"], 2)
        self.assertEqual(restarted.health["players"]["players_cached_complete"], 2)
        self.assertEqual(restarted.health["players"]["players_incomplete_cache"], 1)
        await restarted.async_stop()

    async def test_health_survives_restart_without_replaying_tasks(self):
        await self.updater._mark("players", "ok")
        last = self.updater.health["players"]["last_run"]
        restarted = mod.CompetitionAutoUpdater(
            self.hass, "test", FakeClient(), self.path, Archive)
        self.assertIsNone(restarted.health["players"]["last_run"])
        await restarted.async_start(True, True)
        self.assertEqual(restarted.health["players"],
                         {"status": "ok", "last_run": last})
        self.assertEqual(restarted.health["groups"]["status"], "pending")
        self.assertEqual(len(listeners), 2)
        await restarted.async_stop()

    async def test_each_followed_group_restores_last_checked(self):
        from datetime import datetime, timedelta, timezone
        self.assertEqual(self.updater.group_checked_at, {})
        archive = Archive(self.path)
        archive.record(IDENT, "fixtures", {"partidos": [
            {"id": "future", "fecha": "31/12/2040",
             "estado": "scheduled", "local": "A", "visitante": "B"}
        ]})
        with patch.object(mod, "sync_group", new_callable=AsyncMock) as sync:
            sync.return_value = {"status": "ok"}
            await self.updater._run_group()
            self.assertEqual(sync.await_count, 1)
            self.assertIn("group", self.updater.group_checked_at)
            # The quiet-week policy must not query the same group again.
            await self.updater._run_group()
            self.assertEqual(sync.await_count, 1)
        restarted = mod.CompetitionAutoUpdater(
            self.hass, "test", FakeClient(), self.path, Archive)
        await restarted.async_start(True, True)
        self.assertEqual(restarted.group_checked_at,
                         self.updater.group_checked_at)
        await restarted.async_stop()

    async def test_group_and_player_health_merge_without_erasing_cursors(self):
        await self.updater._save_state({"players": {"offset": 5},
                                        "group_index": 1})
        await self.updater._mark("groups", "failed")
        await self.updater._mark("players", "ok")
        state = stored[self.updater.storage.key]
        self.assertEqual(state["group_index"], 1)
        self.assertEqual(state["players"]["offset"], 5)
        self.assertEqual(state["health"]["groups"]["status"], "failed")
        self.assertEqual(state["health"]["players"]["status"], "ok")

    async def test_invalid_persisted_health_not_restored(self):
        stored[self.updater.storage.key] = {"health": {
            "groups": {"status": "ok", "last_run": "invalid"},
            "players": {"status": "secret", "last_run": "2026-11-11T12:00:00+00:00"}}}
        await self.updater.async_start(True, True)
        self.assertEqual(self.updater.health["groups"]["status"], "pending")
        self.assertEqual(self.updater.health["players"]["status"], "pending")
        await self.updater.async_stop()

    async def test_repeated_identical_standings_do_not_duplicate_snapshots(self):
        archive=Archive(self.path)
        ranking={"clasificacion":[{"id":"a","equipo":"A"},{"id":"b","equipo":"B"}]}
        with sqlite3.connect(self.path) as db:
            before=db.execute(
                "SELECT COUNT(*) FROM snapshots WHERE source='standings'").fetchone()[0]
        # A later refresh with identical content must not create a new snapshot.
        written=archive.record(
            IDENT,"standings",ranking,
            observed_at="2099-01-01T00:00:00+00:00")
        with sqlite3.connect(self.path) as db:
            after=db.execute(
                "SELECT COUNT(*) FROM snapshots WHERE source='standings'").fetchone()[0]
        self.assertFalse(written)
        self.assertEqual(before,after)

    async def test_changed_standings_save_once_and_preserve_previous(self):
        archive=Archive(self.path)
        changed={"clasificacion":[
            {"id":"a","equipo":"A","puntos":8},
            {"id":"b","equipo":"B","puntos":6}]}
        first=archive.record(
            IDENT,"standings",changed,
            observed_at="2099-01-01T00:00:00+00:00")
        duplicate=archive.record(
            IDENT,"standings",changed,
            observed_at="2099-01-02T00:00:00+00:00")
        with sqlite3.connect(self.path) as db:
            snapshots=db.execute(
                "SELECT COUNT(*) FROM snapshots WHERE source='standings'").fetchone()[0]
        self.assertTrue(first)
        self.assertFalse(duplicate)
        self.assertEqual(snapshots,2)
        self.assertEqual(archive.latest(IDENT,"standings")["payload"],changed)

    async def test_bad_refresh_does_not_replace_last_good_snapshot(self):
        archive=Archive(self.path)
        good=archive.latest(IDENT,"standings")
        with self.assertRaises(ValueError):
            archive.record(
                IDENT,"standings",{"clasificacion":"invalid"},
                observed_at="2099-01-01T00:00:00+00:00")
        self.assertEqual(archive.latest(IDENT,"standings"),good)

    async def test_platform_initializes_after_automatic_flags(self):
        # Initial sensor poll must never observe the pre-options defaults.
        init_source=(ROOT/"__init__.py").read_text(encoding="utf-8")
        setup=init_source.split("async def async_setup_entry(",1)[1].split(
            "async def async_unload_entry(",1)[0]
        options_pos=setup.index('["auto_sync_flags"] = (')
        platform_pos=setup.index('async_forward_entry_setups(entry, ["sensor", "calendar"])')
        self.assertLess(options_pos, platform_pos)
        self.assertLess(setup.index('await service.async_start('), platform_pos)

    async def test_disabled_does_not_register_timers_or_fetch(self):
        await self.updater.async_start(False,False)
        self.assertEqual(listeners,[])
        await self.updater.async_stop()

    async def test_enabled_registers_two_cancelable_native_timers(self):
        await self.updater.async_start(True,True)
        self.assertEqual(len(listeners),2)
        self.assertEqual(listeners[0]["interval"],mod.GROUP_INTERVAL)
        self.assertEqual(listeners[1]["interval"],mod.PLAYER_INTERVAL)
        await self.updater.async_stop()
        self.assertTrue(all(x["cancelled"] for x in listeners))

    async def test_time_interval_callbacks_are_marked_for_event_loop(self):
        # HA 2026.11 runs unmarked sync listeners in an executor thread;
        # hass.async_create_task must only run on the event loop.
        self.assertTrue(getattr(mod.CompetitionAutoUpdater._group_tick,
                                "__ha_callback", False))
        self.assertTrue(getattr(mod.CompetitionAutoUpdater._player_tick,
                                "__ha_callback", False))
        await self.updater.async_start(True,True)
        with patch.object(self.updater,"_run_group",new_callable=AsyncMock) as group:
            with patch.object(self.updater,"_run_players",new_callable=AsyncMock) as player:
                listeners[0]["callback"](None)
                listeners[1]["callback"](None)
                await asyncio.sleep(0)
                await asyncio.sleep(0)
                group.assert_awaited_once()
                player.assert_awaited_once()
        await self.updater.async_stop()

    async def test_group_tick_targets_only_followed_group_without_roster(self):
        with patch.object(mod,"sync_group",new_callable=AsyncMock) as sync:
            await self.updater._run_group()
        sync.assert_awaited_once()
        self.assertEqual(sync.await_args.kwargs["fetch_rosters"], True)
        self.assertEqual(sync.await_args.kwargs["expected_competition"]["season_id"],"26/27")
        self.assertEqual(stored[self.updater.storage.key]["group_index"],0)

    async def test_incremental_player_poll_keeps_five_player_cap(self):
        await self.updater.async_start(True, True)
        self.assertEqual(len(listeners), 2)
        self.assertEqual(listeners[1]["interval"], mod.timedelta(minutes=10))
        await self.updater.async_stop()

    async def test_initial_player_pass_rechecks_cached_records(self):
        with patch.object(mod,"sync_player_stats_batch",new_callable=AsyncMock) as sync:
            sync.return_value={"status":"ok","next_offset":5}
            await self.updater._run_players()
        self.assertTrue(sync.await_args.kwargs["force_recheck"])
        self.assertTrue(stored[self.updater.storage.key]["players"]["full_recheck"])

    async def test_recent_weekly_recheck_uses_incremental_mode(self):
        from datetime import datetime, timezone
        await self.updater._save_state({
            "player_full_recheck_at": datetime.now(timezone.utc).isoformat()})
        with patch.object(mod,"sync_player_stats_batch",new_callable=AsyncMock) as sync:
            sync.return_value={"status":"ok","next_offset":5}
            await self.updater._run_players()
        self.assertFalse(sync.await_args.kwargs["force_recheck"])

    async def test_weekly_mode_survives_restart_and_partial_retry(self):
        with patch.object(mod,"sync_player_stats_batch",new_callable=AsyncMock) as sync:
            sync.side_effect=[
                {"status":"partial","errors":1,"next_offset":5},
                {"status":"ok","errors":0,"next_offset":5}]
            await self.updater._run_players()
            self.assertTrue(stored[self.updater.storage.key]["players"]["full_recheck"])
            newer=mod.CompetitionAutoUpdater(
                self.hass,"test",FakeClient(),self.path,Archive)
            await newer._run_players()
            self.assertTrue(sync.await_args.kwargs["force_recheck"])
            self.assertEqual(stored[self.updater.storage.key]["players"]["offset"],5)

    async def test_full_roster_recheck_uses_incremental_when_recent(self):
        from datetime import datetime, timezone
        await self.updater._save_state({"roster_checked_at": {
            "group": datetime.now(timezone.utc).isoformat()}})
        with patch.object(mod,"sync_group",new_callable=AsyncMock) as sync:
            sync.return_value={"status":"ok"}
            await self.updater._run_group()
        self.assertEqual(sync.await_args.kwargs["fetch_rosters"],"on_change")

    async def test_changed_rosters_reopen_completed_player_download(self):
        self.updater._players_enabled = True
        await self.updater._save_state({"bootstrap_completed_groups": ["group"]})
        with patch.object(mod, "sync_group", new_callable=AsyncMock) as sync, \
                patch.object(self.updater, "request_bootstrap") as wake:
            sync.return_value = {"status": "ok", "roster_records_written": 1}
            await self.updater._run_group()
        state = await self.updater._read_state()
        self.assertEqual(state["bootstrap_completed_groups"], [])
        wake.assert_called_once()

    async def test_daily_roster_recheck_timestamp_saved_on_success(self):
        with patch.object(mod,"sync_group",new_callable=AsyncMock) as sync:
            sync.return_value={"status":"ok"}
            await self.updater._run_group()
        self.assertTrue(stored[self.updater.storage.key]["roster_checked_at"]["group"])

    async def test_stats_cursor_moves_and_survives_new_coordinator(self):
        with patch.object(mod,"sync_player_stats_batch",new_callable=AsyncMock) as sync:
            sync.return_value={"status":"ok","next_offset":5}
            await self.updater._run_players()
            self.assertEqual(sync.await_args.args[-1],"a")
            self.assertEqual(sync.await_args.kwargs["offset"],0)
            self.assertEqual(sync.await_args.kwargs["limit"],5)
            self.assertEqual(stored[self.updater.storage.key]["players"]["offset"],5)
            newer=mod.CompetitionAutoUpdater(
                self.hass,"test",FakeClient(),self.path,Archive)
            sync.return_value={"status":"ok","next_offset":None}
            await newer._run_players()
            self.assertEqual(sync.await_args.kwargs["offset"],5)
            self.assertEqual(stored[newer.storage.key]["players"]["team_index"],1)
        await newer.async_stop()

    async def test_scheduler_health_status_without_player_details(self):
        with patch.object(mod,"sync_group",new_callable=AsyncMock) as sync:
            sync.return_value={"status":"ok"}
            await self.updater._run_group()
        health=self.updater.health["groups"]
        self.assertEqual(health["status"],"ok")
        self.assertIsInstance(health["last_run"],str)
        self.assertNotIn("anchor",str(health))

    async def test_scheduler_group_failure_keeps_last_good_snapshot(self):
        with patch.object(mod,"sync_group",new_callable=AsyncMock) as sync:
            sync.side_effect=ValueError("hidden API details")
            await self.updater._run_group()
        self.assertEqual(self.updater.health["groups"]["status"],"failed")
        self.assertNotIn("hidden",str(self.updater.health))

    async def test_partial_batch_retried_once_then_advances(self):
        with patch.object(mod, "sync_player_stats_batch",
                          new_callable=AsyncMock) as sync:
            sync.return_value = {
                "status": "partial", "processed": 5, "saved": 2,
                "skipped_unchanged": 1, "errors": 2,
                "players_without_match_data": 0,
                "next_offset": 5}
            await self.updater._run_players()
            first = stored[self.updater.storage.key]["players"]
            self.assertEqual(first["offset"], 0)
            self.assertEqual(first["retry_attempt"], 1)
            self.assertEqual(self.updater.health["players"]["retry_pending"], 1)
            self.assertEqual(self.updater.health["players"]["errors"], 2)

            await self.updater._run_players()
            second = stored[self.updater.storage.key]["players"]
            self.assertEqual(second["offset"], 5)
            self.assertNotIn("retry_attempt", second)
            self.assertEqual(sync.await_count, 2)
            self.assertEqual(sync.await_args.kwargs["limit"], 5)
            self.assertEqual(self.updater.health["players"]["retry_pending"], 0)

    async def test_retry_success_clears_partial_status(self):
        with patch.object(mod, "sync_player_stats_batch",
                          new_callable=AsyncMock) as sync:
            sync.side_effect = [
                {"status": "partial", "processed": 5, "saved": 2,
                 "errors": 1, "next_offset": 5},
                {"status": "ok", "processed": 5, "saved": 1,
                 "skipped_unchanged": 4, "errors": 0,
                 "next_offset": 5}
            ]
            await self.updater._run_players()
            await self.updater._run_players()
        self.assertEqual(self.updater.health["players"]["status"], "ok")
        self.assertEqual(self.updater.health["players"]["saved"], 1)
        self.assertEqual(self.updater.health["players"]["errors"], 0)
        self.assertEqual(stored[self.updater.storage.key]["players"]["offset"], 5)

    async def test_numeric_health_restored_without_private_fields(self):
        await self.updater._mark("players", "partial", {
            "processed": 5, "saved": 2, "errors": 1,
            "retry_pending": 1, "player_id": "PRIVATE"})
        newer = mod.CompetitionAutoUpdater(
            self.hass, "test", FakeClient(), self.path, Archive)
        await newer.async_start(True, True)
        health = newer.health["players"]
        self.assertEqual(health["errors"], 1)
        self.assertEqual(health["retry_pending"], 1)
        self.assertNotIn("PRIVATE", repr(health))
        self.assertNotIn("player_id", repr(health))
        await newer.async_stop()

    async def test_scheduler_player_health_is_bounded(self):
        with patch.object(mod,"sync_player_stats_batch",new_callable=AsyncMock) as sync:
            sync.return_value={"status":"ok","next_offset":5}
            await self.updater._run_players()
        self.assertEqual(self.updater.health["players"]["status"],"ok")
        self.assertNotIn("team_index",str(self.updater.health))

    async def test_unexpected_group_error_is_contained(self):
        with patch.object(mod,"sync_group",new_callable=AsyncMock) as sync:
            sync.side_effect=TypeError("private service failure")
            await self.updater._run_group()
        self.assertEqual(self.updater.health["groups"]["status"],"failed")
        self.assertNotIn("private",str(self.updater.health))

    async def test_unexpected_player_error_is_contained(self):
        with patch.object(mod,"sync_player_stats_batch",new_callable=AsyncMock) as sync:
            sync.side_effect=RuntimeError("private player details")
            await self.updater._run_players()
        self.assertEqual(self.updater.health["players"]["status"],"failed")
        self.assertNotIn("private",str(self.updater.health))

    async def test_group_archive_failure_is_contained(self):
        with patch.object(self.updater, "_archive_and_groups",
                          new_callable=AsyncMock) as load:
            load.side_effect=OSError("private archive path")
            await self.updater._run_group()
        self.assertEqual(self.updater.health["groups"]["status"], "failed")
        self.assertNotIn("private", str(self.updater.health))

    async def test_player_archive_failure_is_contained(self):
        with patch.object(self.updater, "_archive_and_groups",
                          new_callable=AsyncMock) as load:
            load.side_effect=OSError("private archive path")
            await self.updater._run_players()
        self.assertEqual(self.updater.health["players"]["status"], "failed")
        self.assertNotIn("private", str(self.updater.health))

    async def test_partial_group_refresh_reports_partial(self):
        with patch.object(mod,"sync_group",new_callable=AsyncMock) as sync:
            sync.return_value={"status":"partial"}
            await self.updater._run_group()
        self.assertEqual(self.updater.health["groups"]["status"],"partial")

    async def test_partial_group_retries_during_a_quiet_week(self):
        from datetime import datetime, timedelta, timezone
        archive = Archive(self.path)
        archive.record(IDENT, "fixtures", {"partidos": []})
        with patch.object(mod, "sync_group", new_callable=AsyncMock) as sync:
            sync.return_value = {"status": "partial"}
            await self.updater._run_group()
            await self.updater._run_group()
            self.assertEqual(sync.await_count, 1)
            prior = (datetime.now(timezone.utc) - timedelta(hours=1)).isoformat()
            await self.updater._save_state({
                "group_checked_at": {"group": prior},
                "group_partial_at": {"group": prior}})
            sync.return_value = {"status": "ok"}
            await self.updater._run_group()
            self.assertEqual(sync.await_count, 2)
            self.assertEqual((await self.updater._read_state())["group_partial_at"], {})

    async def test_unfollow_blocks_group_and_player_requests(self):
        archive=Archive(self.path)
        archive.unfollow(IDENT)
        with patch.object(mod,"sync_group",new_callable=AsyncMock) as groups:
            with patch.object(mod,"sync_player_stats_batch",new_callable=AsyncMock) as players:
                await self.updater._run_group()
                await self.updater._run_players()
        groups.assert_not_awaited()
        players.assert_not_awaited()

if __name__=="__main__":
    unittest.main()
