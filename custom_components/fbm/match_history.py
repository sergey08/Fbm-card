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
