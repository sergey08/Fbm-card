"""Calendar per followed group with the followed team's matches.

Events come only from the local archive (no extra FBM downloads).
Match duration is not published by FBM, so events last two hours.
"""
from __future__ import annotations

import json
import sqlite3
from datetime import datetime, timedelta
from pathlib import Path
from urllib.parse import quote
from zoneinfo import ZoneInfo

from homeassistant.components.calendar import CalendarEntity, CalendarEvent
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .const import DOMAIN
from .team_matches import anchor_team_name, calendar_events, next_match

SCAN_INTERVAL = timedelta(minutes=15)


def _read_group(path: str, key: tuple) -> dict | None:
    if not Path(path).is_file():
        return None
    uri = "file:" + quote(str(Path(path).resolve()), safe="/") + "?mode=ro"
    season, phase, group_id = key
    with sqlite3.connect(uri, uri=True) as db:
        columns = {row[1] for row in db.execute(
            "PRAGMA table_info(competitions)")}
        anchor = "anchor_team_id" if "anchor_team_id" in columns else "''"
        row = db.execute(
            f"""SELECT team_name, phase_name, group_name, {anchor}
                FROM competitions
                WHERE season=? AND phase=? AND group_id=? AND followed=1""",
            key).fetchone()
        if row is None:
            return None
        payloads = {}
        for source in ("standings", "fixtures"):
            record = db.execute(
                """SELECT payload FROM snapshots WHERE
                   season=? AND phase=? AND group_id=?
                   AND source=? AND subject=''
                   ORDER BY observed_at DESC LIMIT 1""",
                (season, phase, group_id, source)).fetchone()
            payloads[source] = json.loads(record[0]) if record else {}
    ranking = payloads["standings"].get("clasificacion") or []
    team = anchor_team_name(
        {"anchor_team_id": row[3], "team_name": row[0]}, ranking)
    return {"team_name": team, "phase_name": row[1], "group_name": row[2],
            "matches": payloads["fixtures"].get("partidos") or []}


def _read_keys(path: str) -> list[tuple]:
    if not Path(path).is_file():
        return []
    uri = "file:" + quote(str(Path(path).resolve()), safe="/") + "?mode=ro"
    with sqlite3.connect(uri, uri=True) as db:
        return db.execute(
            """SELECT season, phase, group_id FROM competitions
               WHERE followed=1 ORDER BY season, phase, group_id
               LIMIT 50""").fetchall()


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry,
                            async_add_entities) -> None:
    known = set()

    async def _discover() -> None:
        data = hass.data.get(DOMAIN, {}).get(entry.entry_id)
        if not isinstance(data, dict):
            return
        try:
            keys = await hass.async_add_executor_job(
                _read_keys, data["competitions_sqlite_path"])
        except Exception:
            return
        new = [FBMTeamCalendar(hass, entry, tuple(key))
               for key in keys if tuple(key) not in known]
        known.update(tuple(key) for key in keys)
        if new:
            async_add_entities(new, True)

    from homeassistant.core import callback
    from homeassistant.helpers.dispatcher import async_dispatcher_connect

    @callback
    def _on_refresh() -> None:
        hass.async_create_task(_discover())

    entry.async_on_unload(async_dispatcher_connect(
        hass, f"fbm_competitions_refresh_{entry.entry_id}", _on_refresh))
    hass.async_create_task(_discover())


class FBMTeamCalendar(CalendarEntity):
    _attr_has_entity_name = True
    _attr_icon = "mdi:basketball"

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, key: tuple):
        self.hass = hass
        self._entry_id = entry.entry_id
        self._key = key
        season, phase, group_id = key
        self._attr_unique_id = (
            f"fbm_{entry.entry_id}_{season}_{phase}_{group_id}_calendar")
        self._attr_name = "Partidos"
        self._event = None

    @property
    def event(self):
        return self._event

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        from homeassistant.core import callback
        from homeassistant.helpers.dispatcher import async_dispatcher_connect

        @callback
        def on_refresh() -> None:
            self.async_schedule_update_ha_state(True)

        self.async_on_remove(async_dispatcher_connect(
            self.hass, f"fbm_competitions_refresh_{self._entry_id}",
            on_refresh))

    async def _group(self):
        entry = self.hass.data.get(DOMAIN, {}).get(self._entry_id)
        if not isinstance(entry, dict):
            return None
        try:
            return await self.hass.async_add_executor_job(
                _read_group, entry["competitions_sqlite_path"], self._key)
        except (OSError, ValueError, KeyError, sqlite3.Error):
            return None

    async def async_update(self) -> None:
        group = await self._group()
        if group is None:
            self._attr_available = False
            self._event = None
            return
        self._attr_available = True
        if group["team_name"]:
            self._attr_name = f"Partidos · {group['team_name']}"
        match = next_match(group["matches"], group["team_name"])
        if not match or not match.get("start"):
            self._event = None
            return
        start = datetime.fromisoformat(match["start"])
        self._event = CalendarEvent(
            summary=f"{match['local']} vs {match['visitante']}",
            start=start, end=start + timedelta(hours=2),
            location=", ".join(p for p in (match.get("venue"),
                                           match.get("address")) if p)
            or None,
            description=match.get("maps_url"),
            uid=str(match.get("id") or start.isoformat()))

    async def async_get_events(self, hass, start_date, end_date):
        group = await self._group()
        if group is None:
            return []
        return [CalendarEvent(**event) for event in calendar_events(
            group["matches"], group["team_name"], start_date, end_date)]
