"""Pure helpers for next-match entities, calendars, events and arrows.

Only archived/synced data is used; nothing here touches the network.
Fixtures carry team names (not ids), so the followed team is resolved
through the standings row matching ``anchor_team_id`` with ``team_name``
as a fallback label.
"""
from __future__ import annotations

from datetime import date, datetime, time, timedelta, timezone
from urllib.parse import quote
from zoneinfo import ZoneInfo

MADRID = ZoneInfo("Europe/Madrid")
MATCH_DURATION = timedelta(hours=2)
RESULT_EVENT = "fbm_match_finished"


def anchor_team_name(group: dict, ranking: list[dict]) -> str | None:
    anchor = group.get("anchor_team_id")
    if anchor:
        for row in ranking or []:
            if isinstance(row, dict) and str(row.get("id")) == str(anchor):
                name = row.get("equipo")
                if isinstance(name, str) and name:
                    return name
    name = group.get("team_name")
    return name if isinstance(name, str) and name else None


def fixture_start(match: dict) -> datetime | None:
    """Local (Europe/Madrid) start datetime for an archived fixture."""
    day_raw = match.get("fecha")
    day = None
    if isinstance(day_raw, str):
        try:
            day = (datetime.strptime(day_raw, "%d/%m/%Y").date()
                   if "/" in day_raw else date.fromisoformat(day_raw))
        except ValueError:
            day = None
    clock = None
    hour = match.get("hora")
    if isinstance(hour, str) and hour.strip():
        try:
            clock = time.fromisoformat(hour.strip())
            if clock.tzinfo is not None:
                clock = None
        except ValueError:
            try:
                clock = datetime.strptime(hour.strip(), "%H:%M").time()
            except ValueError:
                clock = None
    if day is not None and clock is not None:
        return datetime.combine(day, clock, tzinfo=MADRID)
    utc = match.get("fecha_hora_utc")
    if isinstance(utc, str) and ("T" in utc or " " in utc):
        try:
            stamp = datetime.fromisoformat(utc.strip().replace("Z", "+00:00"))
        except ValueError:
            stamp = None
        if stamp is not None:
            if stamp.tzinfo is None:
                stamp = stamp.replace(tzinfo=timezone.utc)
            return stamp.astimezone(MADRID)
    if day is not None:
        return datetime.combine(day, time(0, 0), tzinfo=MADRID)
    return None


def maps_url(match: dict) -> str | None:
    parts = [match.get(k) for k in ("campo", "direccion")]
    query = ", ".join(p.strip() for p in parts
                      if isinstance(p, str) and p.strip())
    if not query:
        return None
    return "https://www.google.com/maps/search/?api=1&query=" + quote(query)


def team_fixtures(matches: list[dict], team_name: str | None) -> list[dict]:
    if not team_name:
        return []
    return [m for m in matches or []
            if isinstance(m, dict)
            and team_name in (m.get("local"), m.get("visitante"))]


def _public_match(match: dict, team_name: str) -> dict:
    start = fixture_start(match)
    home = match.get("local") == team_name
    score = match.get("marcador")
    return {
        "id": match.get("id"),
        "team": team_name,
        "opponent": match.get("visitante") if home else match.get("local"),
        "home": home,
        "local": match.get("local"),
        "visitante": match.get("visitante"),
        "jornada": match.get("jornada"),
        "estado": match.get("estado"),
        "start": start.isoformat() if start else None,
        "venue": match.get("campo"),
        "address": match.get("direccion"),
        "maps_url": maps_url(match),
        "score": ({"local": score["local"], "visitante": score["visitante"]}
                  if isinstance(score, dict)
                  and type(score.get("local")) is int
                  and type(score.get("visitante")) is int else None),
    }


def next_match(matches: list[dict], team_name: str | None,
               now: datetime | None = None) -> dict | None:
    now = now or datetime.now(MADRID)
    candidates = []
    for match in team_fixtures(matches, team_name):
        if match.get("estado") not in ("scheduled", "unknown"):
            continue
        start = fixture_start(match)
        if start is None or start < now - MATCH_DURATION:
            continue
        candidates.append((start, str(match.get("id") or ""), match))
    if not candidates:
        return None
    candidates.sort(key=lambda item: (item[0], item[1]))
    return _public_match(candidates[0][2], team_name)


def calendar_events(matches: list[dict], team_name: str | None,
                    start: datetime, end: datetime) -> list[dict]:
    events = []
    for match in team_fixtures(matches, team_name):
        begin = fixture_start(match)
        if begin is None:
            continue
        finish = begin + MATCH_DURATION
        if finish < start or begin > end:
            continue
        public = _public_match(match, team_name)
        location = ", ".join(p for p in (match.get("campo"),
                                         match.get("direccion"))
                             if isinstance(p, str) and p.strip())
        description_bits = []
        if match.get("jornada") is not None:
            description_bits.append(f"Jornada {match['jornada']}")
        if public["score"]:
            description_bits.append(
                f"Resultado: {public['score']['local']}-"
                f"{public['score']['visitante']}")
        if public["maps_url"]:
            description_bits.append(public["maps_url"])
        events.append({
            "uid": str(match.get("id") or
                       f"{begin.isoformat()}-{match.get('local')}-"
                       f"{match.get('visitante')}"),
            "summary": f"{match.get('local')} vs {match.get('visitante')}",
            "start": begin,
            "end": finish,
            "location": location or None,
            "description": " · ".join(description_bits) or None,
        })
    return sorted(events, key=lambda e: (e["start"], e["uid"]))


def newly_finished(before: list[dict], after: list[dict],
                   team_name: str | None) -> list[dict]:
    """Anchor-team matches that became finished with a score."""
    previous = {m.get("id"): m for m in before or [] if isinstance(m, dict)}
    result = []
    for match in team_fixtures(after, team_name):
        if match.get("estado") != "finished":
            continue
        public = _public_match(match, team_name)
        if public["score"] is None:
            continue
        old = previous.get(match.get("id"))
        if old is not None and old.get("estado") == "finished" \
                and isinstance(old.get("marcador"), dict):
            continue
        result.append(public)
    return result


def position_deltas(current: list[dict],
                    history: list[list[dict]]) -> dict:
    """Map team id -> position change vs previous comparable snapshot.

    ``history`` is a list of older standings payloads (newest first).
    The comparison snapshot is the first one whose max ``jugados`` is
    lower than the current max, so intra-round corrections are skipped.
    Positive delta means the team climbed (position number decreased).
    """
    def rows(payload):
        return [r for r in payload or [] if isinstance(r, dict)]

    def max_played(payload):
        values = [r["jugados"] for r in rows(payload)
                  if type(r.get("jugados")) is int]
        return max(values) if values else None

    current_rows = rows(current)
    current_played = max_played(current_rows)
    if current_played is None:
        return {}
    previous = None
    for payload in history or []:
        played = max_played(payload)
        if played is not None and played < current_played:
            previous = rows(payload)
            break
    if previous is None:
        return {}
    before = {str(r["id"]): r["posicion"] for r in previous
              if r.get("id") is not None
              and type(r.get("posicion")) is int}
    deltas = {}
    for row in current_rows:
        key = str(row.get("id"))
        if key in before and type(row.get("posicion")) is int:
            deltas[key] = before[key] - row["posicion"]
    return deltas
