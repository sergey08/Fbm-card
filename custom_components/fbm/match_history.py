"""Inspect completed matches without exporting personal details."""
from collections import Counter
import re


def summarize_history(payload):
    if not isinstance(payload, dict) or payload.get("error") or payload.get("resultado") == "error":
        raise ValueError("Respuesta de partido inválida")
    live = payload.get("envivo") or payload.get("enVivo")
    if not isinstance(live, dict):
        return {"status": "missing_history"}
    rows = live.get("historialacciones", live.get("historialAcciones"))
    if not isinstance(rows, list):
        return {"status": "missing_actions"}
    periods = {}
    rejected = 0
    for row in rows:
        if not isinstance(row, dict):
            rejected += 1
            continue
        period = row.get("numero_periodo", row.get("numeroPeriodo"))
        if type(period) is not int or not 1 <= period <= 30:
            rejected += 1
            continue
        counts = periods.setdefault(str(period), Counter())
        counts["rows"] += 1
        if row.get("eliminado") in (True, 1, "1", "true"):
            counts["deleted"] += 1
            continue
        if row.get("publicado") in (False, 0, "0", "false"):
            counts["unpublished"] += 1
            continue
        action = row.get("accion_tipo", row.get("accionTipo"))
        if isinstance(action, str):
            action = action.strip().upper()
        if ((type(action) is int and 0 <= action <= 9999)
                or (isinstance(action, str) and re.fullmatch(r"[A-Z0-9_-]{1,32}", action))):
            counts[f"type_{action}"] += 1
        else:
            counts["unknown_type"] += 1
        for field in ("tiempo_partido", "dorsal", "equipo_id", "componente_id",
                      "puntos_local", "puntos_visitante", "autoincremental_id"):
            first, *rest = field.split("_")
            camel = first + "".join(part.title() for part in rest)
            if row.get(field, row.get(camel)) not in (None, ""):
                counts[field] += 1
    return {"status": "ok" if periods else "empty" if not rows else "unrecognized",
            "rows": len(rows), "rejected": rejected,
            "periods": {key: dict(value) for key, value in periods.items()}}


def archived_result(entry, match_id):
    """Only allow matches with a final score from a followed group."""
    archive = entry["competitions_archive_factory"](entry["competitions_sqlite_path"])
    for group in archive.followed():
        snapshot = archive.latest({**group, "season_verified": True}, "fixtures")
        if not snapshot:
            continue
        for match in snapshot["payload"]["partidos"]:
            score = match.get("marcador")
            if (match.get("id") == match_id and isinstance(score, dict)
                    and all(type(score.get(side)) is int and score[side] >= 0
                            for side in ("local", "visitante"))
                    and score["local"] != score["visitante"]):
                return True
    return False


def register_history_probe(hass):
    from homeassistant.core import SupportsResponse
    from homeassistant.exceptions import HomeAssistantError
    from .const import DOMAIN

    async def probe(call):
        user_id = call.context.user_id
        user = await hass.auth.async_get_user(user_id) if user_id else None
        if not user or not user.is_admin:
            raise HomeAssistantError("Se requiere una cuenta administradora")
        match_id = call.data.get("partido")
        if not isinstance(match_id, str) or not 1 <= len(match_id.strip()) <= 512:
            raise HomeAssistantError("Identificador de partido inválido")
        for entry in list(hass.data.get(DOMAIN, {}).values()):
            if not isinstance(entry, dict) or "competitions_archive_factory" not in entry:
                continue
            if await hass.async_add_executor_job(archived_result, entry, match_id):
                try:
                    return await entry["cliente_independiente"].async_history_probe(match_id)
                except Exception:
                    raise HomeAssistantError("No se pudo consultar el historial FBM") from None
        raise HomeAssistantError("Se requiere un partido con resultado archivado")

    hass.services.async_register(DOMAIN, "diagnostico_historial", probe,
                                 supports_response=SupportsResponse.ONLY)


def _remaining(clock):
    parts = clock.replace(",", ".").split(":")
    if len(parts) not in (2, 3):
        return None
    try:
        return sum(float(part) * 60 ** i for i, part in enumerate(reversed(parts)))
    except ValueError:
        return None


def match_timeline(payload, shot_map=None):
    """Return only sporting events. Keep unknown sides unassigned."""
    summary = summarize_history(payload)
    if summary["status"] in ("missing_history", "empty"):
        return {"events": []}
    if summary["status"] != "ok":
        raise ValueError("Historial no reconocido")
    live = payload.get("envivo") or payload["enVivo"]
    rows = live.get("historialacciones", live.get("historialAcciones"))
    teams = {}
    players = {}
    for side, suffix in (("local", "Local"), ("visitante", "Visitante")):
        roster = live.get("jugadoresenpista" + side) or live.get("jugadoresEnPista" + suffix)
        if not isinstance(roster, list):
            continue
        for player in roster:
            if not isinstance(player, dict):
                continue
            team = player.get("id_equipo", player.get("idequipo", player.get("idEquipo")))
            if team not in (None, "", 0, "0"):
                teams.setdefault(str(team), set()).add(side)
            number = str(player.get("dorsal", "")).strip()
            name = player.get("nombre")
            if number and isinstance(name, str) and name.strip():
                players.setdefault((side, number), set()).add(name.strip()[:100])

    for side, field in (("local", "jugadoreslocales"), ("visitante", "jugadoresvisitantes")):
        roster = (shot_map or {}).get(field)
        if isinstance(roster, list):
            for player in roster:
                if isinstance(player, dict) and isinstance(player.get("nombre"), str):
                    number = str(player.get("dorsal", "")).strip()
                    name = player["nombre"].strip()
                    if number and name:
                        players.setdefault((side, number), set()).add(name[:100])

    events = []
    for row in rows:
        if not isinstance(row, dict):
            continue
        if row.get("eliminado") in (True, 1, "1", "true", "S", "SI"):
            continue
        if row.get("publicado") in (False, 0, "0", "false", "N", "NO"):
            continue
        period = row.get("numero_periodo", row.get("numeroPeriodo"))
        action = row.get("accion_tipo", row.get("accionTipo"))
        if type(period) is not int or not 1 <= period <= 30 or not isinstance(action, str):
            continue
        action = action.strip().upper()
        if not re.fullmatch(r"[A-Z0-9_-]{1,48}", action):
            continue
        team = str(row.get("equipo_id", row.get("equipoId")))
        number = str(row.get("dorsal", "")).strip()
        clock = str(row.get("tiempo_partido", row.get("tiempoPartido", "")))
        local = row.get("puntos_local", row.get("puntosLocal"))
        away = row.get("puntos_visitante", row.get("puntosVisitante"))
        score = [local, away] if all(type(n) is int and n >= 0 for n in (local, away)) else None
        events.append({"period": period, "action": action, "team": team,
                       "clock": clock if re.fullmatch(r"[0-9:.,]{1,16}", clock) else "",
                       "number": number if re.fullmatch(r"[0-9A-Za-z]{1,3}", number) else "",
                       "score": score, "order": row.get("autoincremental_id", row.get("autoincrementalId"))})
    if not events:
        raise ValueError("Acciones no interpretables")
    if all(type(e["order"]) is int for e in events) and len({e["order"] for e in events}) == len(events):
        events.sort(key=lambda e: (e["period"], e["order"]))
    elif events[0]["period"] > events[-1]["period"]:
        events.reverse()
    if all(_remaining(e["clock"]) is not None for e in events):
        events.sort(key=lambda e: (e["period"], -_remaining(e["clock"])))

    # Some FBM feeds count backwards from the final score on made shots.
    values = {"CANASTA-1P": 1, "CANASTA-2P": 2, "CANASTA-3P": 3}
    shots = [e for e in events if e["action"] in values]
    if shots and all(e["score"] is not None for e in shots):
        if sum(shots[0]["score"]) > sum(shots[-1]["score"]):
            shots.reverse()
        previous = [0, 0]
        for shot in shots:
            score = shot["score"]
            delta = (score[0] - previous[0], score[1] - previous[1])
            points = values[shot["action"]]
            if delta in ((points, 0), (0, points)) and shot["team"] not in ("None", "", "0"):
                teams.setdefault(shot["team"], set()).add("local" if delta[0] else "visitante")
            previous = score

    running = [0, 0]
    for event in events:
        sides = teams.get(event.pop("team"), set())
        event.pop("order")
        side = next(iter(sides)) if len(sides) == 1 else None
        event["side"] = side
        names = players.get((side, event["number"]), set())
        event["name"] = next(iter(names)) if len(names) == 1 else ""
        points = values.get(event["action"])
        if points and running is not None:
            if side is None:
                running = None
            else:
                running[0 if side == "local" else 1] += points
        event["score"] = running.copy() if running is not None else None
    return {"events": events}
