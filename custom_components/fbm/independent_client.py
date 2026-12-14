"""Orquestacion explicita de identidad independiente y consultas FBM."""
from __future__ import annotations

import asyncio
from datetime import date
import re
from time import monotonic

from .aficion_adapter import AficionFBMAdapter, FBMAccessNotValidated
from .guest_session import DeviceProfile
from .independent_identity import IdentityError
from .device_protocol import post_device_form, registration_fields, extract_identity_fields
from .query_cache import QueryCache


class IndependentClient:
    """Mantiene sesiones en memoria; no registra ni realiza trafico al crearse."""

    def __init__(self, identity_store, *, recovery_store=None):
        self._store = identity_store
        self._recovery_store = recovery_store
        self._adapter = None
        self._lock = asyncio.Lock()
        self._restore_after = 0.0
        self._cache = QueryCache(ttl_seconds=300, max_entries=128)

    async def async_create_identity(self) -> None:
        """Crea una identidad persistente cuando se solicita expresamente."""
        async with self._lock:
            await self._store.async_create()
            self._adapter = None
            self._cache.clear()

    async def async_status(self) -> dict[str, bool]:
        """Estado sin credenciales ni identificadores."""
        async with self._lock:
            identity = await self._store.async_load()
            return {"identidad_creada": identity is not None,
                    "candidato_guardado": bool(identity and identity.candidate_device_id),
                    "registro_pendiente": bool(identity and identity.registration_state == "pending"),
                    "sesion_en_memoria": self._adapter is not None,
                    "sesion_vigente": bool(self._adapter and self._adapter.session_is_usable())}

    async def async_bind_candidate(self, candidate_device_id: str) -> None:
        """Vincula un candidato proporcionado por un flujo de provision explicito."""
        async with self._lock:
            identity = await self._store.async_load()
            if identity is None:
                raise IdentityError("No existe una identidad local")
            await self._store.async_bind_candidate(identity.uid, candidate_device_id)
            self._adapter = None
            self._cache.clear()

    async def async_register(self, android_release: str) -> None:
        """Solicita un registro experimental solo cuando se llama explicitamente."""
        if not isinstance(android_release, str) or not android_release.strip():
            raise ValueError("Se requiere una version de perfil Android")
        async with self._lock:
            identity = await self._store.async_begin_registration()
            await self._registration_request(identity, android_release, allow_duplicate=False)

    async def async_recover_registration(self, android_release: str) -> None:
        """Reintento de recuperacion expresamente solicitado, nunca automatico."""
        if not isinstance(android_release, str) or not android_release.strip():
            raise ValueError("Se requiere una version de perfil Android")
        async with self._lock:
            identity = await self._store.async_load()
            if identity is None or identity.registration_state != "pending" or identity.candidate_device_id is not None:
                raise IdentityError("No hay un registro pendiente de recuperar")
            await self._registration_request(identity, android_release, allow_duplicate=True)

    async def _registration_request(self, identity, android_release, *, allow_duplicate):
        form = registration_fields(uid=identity.uid, plataforma="Android " + android_release.strip(),
                                   tipo_dispositivo="mobile", version="5.0.42")
        response = await asyncio.to_thread(post_device_form, form)
        try:
            _, device_id = extract_identity_fields(response, allow_duplicate=allow_duplicate)
        except ValueError as exc:
            raise IdentityError("Registro no validado; no se guardo un candidato") from None
        await self._store.async_bind_candidate(identity.uid, device_id)
        self._adapter = None
        self._cache.clear()

    async def async_connect(self, android_release: str) -> None:
        """Solicita acceso cuando se indica expresamente; no registra dispositivos."""
        if not isinstance(android_release, str) or not android_release.strip():
            raise ValueError("Se requiere una version de perfil Android")
        async with self._lock:
            await self._connect_locked(android_release)
            self._restore_after = 0.0

    async def _connect_locked(self, android_release: str) -> None:
        self._adapter = None
        self._cache.clear()
        identity = await self._store.async_load()
        if identity is None or not identity.candidate_device_id:
            raise IdentityError("Falta una identidad con candidato de dispositivo")
        release = android_release.strip()
        profile = DeviceProfile(uid=identity.uid, plataforma="Android " + release,
                                tipo_dispositivo="mobile", version="5.0.42")
        self._adapter = await AficionFBMAdapter.access_with_profile(profile, identity.candidate_device_id)
        if self._recovery_store is not None:
            try:
                await self._recovery_store.async_save({"format": 1, "android_release": release})
            except Exception:
                pass

    async def async_restore(self) -> bool:
        """Reuse existing device access; initial registration stays explicit."""
        async with self._lock:
            return await self._restore_locked()

    async def _restore_locked(self) -> bool:
        if self._adapter is not None and self._adapter.session_is_usable():
            return True
        if self._recovery_store is None or monotonic() < self._restore_after:
            return False
        try:
            saved = await self._recovery_store.async_load()
            if not isinstance(saved, dict) or set(saved) != {"format", "android_release"} or saved["format"] != 1:
                return False
            release = saved["android_release"]
            if not isinstance(release, str) or not release.strip() or len(release) > 32:
                return False
            await self._connect_locked(release)
            return True
        except Exception:
            # Sync and dashboards can share a client during an outage.
            self._restore_after = monotonic() + 30
            return False

    async def async_disconnect(self) -> None:
        """Olvida la sesion en memoria sin eliminar la identidad persistida."""
        async with self._lock:
            self._adapter = None
            self._cache.clear()

    async def _cached_query(self, key, operation, *, ttl):
        """Serializa consultas y conserva solo resultados normalizados en memoria."""
        async with self._lock:
            if not await self._restore_locked():
                raise FBMAccessNotValidated("Se requiere una conexion vigente")
            cached = self._cache.get(key)
            if cached is not None:
                return cached
            result = await operation(self._adapter)
            self._cache.put(key, result, ttl_seconds=ttl)
            return result

    async def async_search_players(self, text: str) -> dict:
        if not isinstance(text, str) or not 2 <= len(text.strip()) <= 100:
            raise ValueError("Nombre de jugador no válido")

        query = text.strip()
        variants = [query]
        if re.fullmatch(r"[a-z]{3,}[ns]", query, re.IGNORECASE | re.ASCII):
            vowel = re.search(r"[aeiou](?=[^aeiou]*$)", query, re.IGNORECASE)
            if vowel:
                index = vowel.start()
                variants.append(query[:index] + query[index].translate(
                    str.maketrans("aeiouAEIOU", "áéíóúÁÉÍÓÚ")) + query[index + 1:])

        async def search(adapter):
            rows = []
            completed = False
            for variant in variants:
                offset = 0
                pages = []
                for _ in range(3):
                    try:
                        data = await adapter.search("buscarJugador", variant, offset)
                    except Exception:
                        break
                    matches = data.get("jugadores")
                    if data.get("error") or data.get("resultado") == "error" or not isinstance(matches, list):
                        break
                    completed = True
                    if not matches or matches in pages:
                        break
                    pages.append(matches)
                    rows.extend(matches[:50 - len(rows)])
                    if len(rows) >= 50:
                        break
                    offset += len(matches)
                if len(rows) >= 50:
                    break
            if not completed:
                raise ValueError("FBM no devolvió una búsqueda de jugadores válida")
            players = []
            seen = set()
            for row in rows:
                if not isinstance(row, dict):
                    continue
                ident, name = row.get("Id", row.get("id")), row.get("Nombre", row.get("nombre"))
                if (type(ident) is not str or not ident.strip() or len(ident) > 512 or
                        type(name) is not str or not name.strip() or len(name) > 256):
                    continue
                team = {}
                for target, source in (
                    ("nombre", "NombreEquipo"), ("categoria", "Categoria"), ("temporada", "Temporada")
                ):
                    value = row.get(source, row.get(source[0].lower() + source[1:]))
                    if isinstance(value, str) and len(value) <= 256:
                        team[target] = value
                key = (ident, team.get("nombre"), team.get("categoria"), team.get("temporada"))
                if key not in seen:
                    seen.add(key)
                    players.append({"equipo": team, "jugador": {"id": ident, "nombre": name}})
            return {"jugadores": players, "registros": len(rows)}

        return await self._cached_query(("buscar_jugador", text.strip()), search, ttl=60)

    async def async_player_search_selection(self, player_id: str) -> dict:
        self._validate_team_id(player_id)
        return await self._cached_query(
            ("seleccion_jugador", player_id), lambda adapter: adapter.player_search_selection(player_id), ttl=300)

    async def async_search_teams(self, text: str, skip: int = 0) -> list[dict[str, str]]:
        if not isinstance(text, str) or not text.strip() or len(text) > 100 or type(skip) is not int or not 0 <= skip <= 10000:
            raise ValueError("Busqueda no valida")
        return await self._cached_query(("equipos", text, skip), lambda adapter: adapter.search_teams(text, skip), ttl=300)

    async def async_timeline(self, match_id: str) -> dict:
        if not isinstance(match_id, str) or not 1 <= len(match_id.strip()) <= 512:
            raise ValueError("Identificador de partido inválido")
        return await self._cached_query(
            ("timeline", match_id), lambda adapter: adapter.timeline(match_id), ttl=300)

    async def async_history_probe(self, match_id: str) -> dict:
        return await self._cached_query(
            ("history_probe", match_id), lambda adapter: adapter.history_probe(match_id), ttl=300)

    async def async_shot_map(self, match_id: str) -> dict:
        if type(match_id) is not str or not match_id.strip() or len(match_id) > 512:
            raise ValueError("Identificador de partido no válido")
        return await self._cached_query(
            ("shot_map", match_id), lambda adapter: adapter.shot_map(match_id), ttl=60)

    async def async_team_phase_options(self, team_id: str) -> dict:
        self._validate_team_id(team_id)
        return await self._cached_query(("fases", team_id), lambda adapter: adapter.team_phase_options(team_id), ttl=300)

    async def async_team_schedule(self, team_id: str, start: date, end: date, round_id: str | None = None) -> dict:
        self._validate_team_id(team_id)
        if type(start) is not date or type(end) is not date or start > end or (end - start).days > 366:
            raise ValueError("Rango de fechas no valido")
        if round_id is not None:
            self._validate_team_id(round_id)
        async def query(adapter):
            if round_id is None:
                return await adapter.team_schedule(team_id, start, end)
            return await adapter.team_schedule(team_id, start, end, round_id)
        return await self._cached_query(("horarios", team_id, start.isoformat(), end.isoformat(), round_id or ""), query, ttl=60)

    async def async_team_schedule_probe(self, team_id: str, start: date, end: date,
                                        round_id: str | None = None) -> dict:
        """Explicit DEV-only diagnostic, never caches personal match data."""
        self._validate_team_id(team_id)
        if type(start) is not date or type(end) is not date or start > end or (end - start).days > 366:
            raise ValueError("Rango de fechas no valido")
        if round_id is not None:
            self._validate_team_id(round_id)
        async with self._lock:
            if self._adapter is None or not self._adapter.session_is_usable():
                raise FBMAccessNotValidated("Se requiere sesión FBM vigente")
            return await self._adapter.team_schedule_probe(team_id, start, end, round_id)

    async def async_team_diagnostic(self, team_id: str, kind: str,
                                    start: date | None = None, end: date | None = None) -> dict:
        """Administrator-triggered, read-only; no caching of raw responses."""
        self._validate_team_id(team_id)
        if kind not in ("roster", "schedule"):
            raise ValueError("Diagnóstico no permitido")
        if kind == "schedule" and (type(start) is not date or type(end) is not date
                                   or start > end or (end - start).days > 366):
            raise ValueError("Fechas inválidas")
        async with self._lock:
            if self._adapter is None or not self._adapter.session_is_usable():
                return {"ok": False, "stage": "session", "category": "not_connected"}
            if kind == "roster":
                return await self._adapter.team_roster_diagnostic(team_id)
            return await self._adapter.team_schedule_diagnostic(team_id, start, end)

    async def async_team_group_identity(self, team_id: str) -> dict:
        """Read official current group; do not enable follow or infer season."""
        self._validate_team_id(team_id)
        # No query cache here: this verification must never look fresher
        # than it is, particularly before enabling persistent following.
        async with self._lock:
            if not await self._restore_locked():
                raise FBMAccessNotValidated("Se requiere sesión FBM vigente")
            return await self._adapter.team_group_identity(team_id)

    async def async_verify_group_season(self, team_ids: list[str]) -> dict:
        """Read two official player-team details to corroborate the season.

        Never persist or expose private player detail records.
        """
        if (type(team_ids) is not list or len(team_ids) < 2
                or any(type(x) is not str or not x.strip() or len(x) > 512
                       for x in team_ids)):
            raise ValueError("Equipos no válidos")
        async with self._lock:
            if not await self._restore_locked():
                raise FBMAccessNotValidated("Se requiere sesión FBM vigente")
            return await self._adapter.verify_group_season(team_ids)

    async def async_team_roster(self, team_id: str) -> dict:
        """On-demand roster; same adapter to be used for opt-in group syncing."""
        self._validate_team_id(team_id)
        return await self._cached_query(
            ("plantilla", team_id),
            lambda adapter: adapter.team_roster(team_id),
            ttl=120,
        )

    async def async_player_detail(self, player_id: str) -> dict:
        """Detail is queried only on explicit request; no implicit follow."""
        self._validate_team_id(player_id)
        return await self._cached_query(
            ("jugador", player_id), lambda adapter: adapter.player_detail(player_id),
            ttl=120,
        )

    async def async_player_detail_diagnostic(self, player_id: str) -> dict:
        """Explicit diagnostic; no raw player data returned or cached."""
        self._validate_team_id(player_id)
        async with self._lock:
            if self._adapter is None or not self._adapter.session_is_usable():
                return {"ok": False, "stage": "session", "category": "not_connected"}
            return await self._adapter.player_detail_diagnostic(player_id)

    async def async_player_statistics(self, player_id: str, team_id: str) -> dict:
        """Explicit read of a player of a verified team; no automatic sync."""
        self._validate_team_id(player_id)
        self._validate_team_id(team_id)
        return await self._cached_query(
            ("estadisticas_jugador", player_id, team_id),
            lambda adapter: adapter.player_statistics(player_id, team_id),
            ttl=120,
        )

    async def async_player_statistics_diagnostic(self, player_id: str, team_id: str) -> dict:
        """Explicit stats diagnostic, no raw records stored or returned."""
        self._validate_team_id(player_id)
        self._validate_team_id(team_id)
        async with self._lock:
            if self._adapter is None or not self._adapter.session_is_usable():
                return {"ok": False, "stage": "session", "category": "not_connected"}
            return await self._adapter.player_statistics_diagnostic(player_id, team_id)

    async def async_team_standings(self, team_id: str) -> dict:
        self._validate_team_id(team_id)
        return await self._cached_query(("clasificacion", team_id), lambda adapter: adapter.team_standings(team_id), ttl=120)

    @staticmethod
    def _validate_team_id(value):
        if not isinstance(value, str) or not value.strip() or len(value) > 512:
            raise ValueError("Identificador deportivo no valido")
