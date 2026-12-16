# **FBM Card v0.2.25 · Next match, standings arrows and English**

## English

- **Next-match sensor and calendar** per followed group: a timestamp entity with opponent, home/away, round, venue, address and a Maps link, a calendar with the group's fixtures, and an `fbm_match_finished` event when a followed match ends with a score, ready for automations. Archived data only, no extra FBM downloads.
- **Standings arrows and trophy**: green ↑ / red ↓ versus the previous comparable archived round and 🏆 for the leader, with an aligned position column. The followed team's row is highlighted in amber with a left border and a bold name.
- **Round navigation** in the standings with ‹ ›: browse past rounds reconstructed from archived results (2 points per win, 1 per loss) with position arrows versus the previous round. The right arrow is disabled on the current official table, so no future rounds.
- **Repair issues** in Home Assistant when a group's refresh fails repeatedly, its phase/group changes or its archived data goes stale; they clear automatically once refreshing works again.
- **Play-by-play filters** by team and shirt number, on top of the existing period filter.
- **Metric selector** on the player chart: points, assists, fouls, rebounds, steals, turnovers, rating and more, with negative values in red.
- **English interface** with automatic language from Home Assistant (`idioma: auto|es|en`, selectable in the visual editor). The fixed-team visual editor already existed and keeps working.

After updating from HACS, restart Home Assistant and reload the panel.

## Español

- **Sensor de próximo partido y calendario** por grupo seguido: entidad con fecha y hora, rival, local/visitante, jornada, pabellón, dirección y enlace a Maps, calendario con los partidos del grupo y evento `fbm_match_finished` cuando un partido seguido termina con marcador, listo para automatizaciones. Solo datos archivados, sin descargas nuevas a la FBM.
- **Flechas y copa en la clasificación**: verde ↑ / roja ↓ respecto a la jornada anterior comparable archivada y 🏆 para el primero, con la columna de posición alineada. La fila del equipo seguido se resalta en ámbar, con borde izquierdo y nombre en negrita.
- **Navegación por jornada** en la clasificación con ‹ ›: recorre las jornadas pasadas reconstruidas desde los resultados archivados (2 puntos por victoria y 1 por derrota) con flechas de posición respecto a la jornada anterior. La flecha derecha está deshabilitada en la tabla oficial actual, sin jornadas futuras.
- **Avisos de reparación** en Home Assistant si el refresco de un grupo falla repetidamente, cambia su fase/grupo o el archivo queda obsoleto; se limpian solos al volver a refrescar bien.
- **Filtros en el jugada a jugada** por equipo y dorsal, además del filtro de periodo existente.
- **Selector de métrica** en el gráfico del jugador: puntos, asistencias, faltas, rebotes, recuperaciones, pérdidas, valoración y más, con los valores negativos en rojo.
- **Interfaz en inglés** con idioma automático de Home Assistant (`idioma: auto|es|en`, seleccionable en el editor visual). El editor visual de equipo fijo ya existía y sigue funcionando.

Tras actualizar desde HACS, reinicia Home Assistant y recarga el panel.
