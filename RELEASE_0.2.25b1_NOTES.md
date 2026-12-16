# **FBM Card v0.2.25b1 · Next match, arrows, filters and English (beta)**

## English

- **Next-match sensor and calendar per followed group**: state is the next match start of the followed team, with opponent, round, venue, address and Google Maps link as attributes; a calendar entity lists the team's matches (two-hour events, FBM does not publish duration). A `fbm_match_finished` bus event fires when a match becomes finished with a score, ready for automations. Archived data only, no extra FBM downloads.
- **Standings arrows**: green ↑ when a team climbed versus the previous comparable archived round, red ↓ when it dropped, and a 🏆 for the leader. No arrow is invented without a comparable snapshot.
- **Repair issues**: Home Assistant warns when a followed group fails to refresh repeatedly, when FBM reports a new phase/group (competition changed), or when the archived snapshot is stale. Issues clear automatically after a successful refresh.
- **Play-by-play filters** by team and shirt number, on top of the period filter.
- **Player chart metric selector**: points, assists, fouls, rebounds, steals, turnovers, rating and more, per game.
- **English interface** with automatic language from Home Assistant; force Spanish or English with `idioma: es|en` in the card config or the visual editor. Spanish remains the fallback.

Beta for validation in Home Assistant. The stable release is still v0.2.24.

After updating from HACS, restart Home Assistant and reload the panel.

## Español

- **Sensor de próximo partido y calendario por grupo seguido**: el estado es el inicio del próximo partido del equipo seguido, con rival, jornada, pabellón, dirección y enlace a Google Maps como atributos; una entidad de calendario lista los partidos del equipo (eventos de dos horas, la FBM no publica duración). Un evento `fbm_match_finished` en el bus de HA avisa cuando un partido pasa a finalizado con marcador, listo para automatizaciones. Solo datos archivados, sin descargas nuevas a la FBM.
- **Flechas en la clasificación**: verde ↑ si el equipo subió respecto a la jornada anterior comparable archivada, roja ↓ si bajó, y 🏆 para el primero. Sin snapshot comparable no se inventa flecha.
- **Avisos de reparación**: Home Assistant avisa si un grupo seguido falla al refrescar repetidamente, si la FBM indica una fase/grupo nuevo (cambio de competición) o si el snapshot archivado está obsoleto. Los avisos se limpian solos al refrescar bien.
- **Filtros en el jugada a jugada** por equipo y por dorsal, además del filtro de periodo.
- **Selector de métrica en el gráfico del jugador**: puntos, asistencias, faltas, rebotes, recuperaciones, pérdidas, valoración y más, por partido.
- **Interfaz en inglés** con idioma automático desde Home Assistant; fuerza español o inglés con `idioma: es|en` en la configuración de la tarjeta o en el editor visual. El español sigue siendo el idioma por defecto.

Versión beta para validación en Home Assistant. La estable sigue siendo v0.2.24.

Tras actualizar desde HACS, reinicia Home Assistant y recarga el panel.
