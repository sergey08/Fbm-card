# **FBM Card 0.2.26b1 · Tarjeta de próximos partidos (beta)**

## English

- The existing **Próximos partidos** card type now shows the next match of every followed team in a single card, ordered by kick-off (before, it showed one competition's agenda by rounds). Existing configurations keep working; `group_index` is accepted and ignored. Each match shows round, date and time (Madrid local time), home vs away with crests when available, competition/group/phase as secondary data and the venue linked to Google Maps. The followed team is highlighted in amber with a bold name; teams without an upcoming match are skipped and an empty state is shown when there are none.
- Visual editor with title, language (`idioma: auto|es|en`) and competitions sensor; minimal YAML: `type: custom:fbm-card`, `modo_experimental: true`, `tipo_tarjeta: proximos`, with optional `title` and `entity: sensor.competiciones`.
- Next-match attributes (sensor and `sensor.competiciones`) now also carry home/away crest references, backwards compatible. Archived data only, no extra FBM downloads.

Beta for validation in Home Assistant. The stable release is still v0.2.25.

After updating from HACS, restart Home Assistant and reload the panel.

## Español

- El tipo de tarjeta **Próximos partidos** que ya existía muestra ahora el próximo partido de todos los equipos seguidos en una sola tarjeta, ordenados por fecha y hora (antes mostraba la agenda por jornadas de una sola competición). Las configuraciones existentes siguen funcionando; `group_index` se acepta y se ignora. Cada partido muestra jornada, fecha y hora, local vs visitante con escudos cuando están disponibles, competición/grupo/fase como dato secundario y pabellón enlazado a Google Maps. El equipo seguido se resalta en ámbar con el nombre en negrita; los equipos sin próximo partido se omiten y hay estado vacío claro si no hay ninguno.
- Editor visual con título, idioma (`idioma: auto|es|en`) y sensor de competiciones; YAML mínimo: `type: custom:fbm-card`, `modo_experimental: true`, `tipo_tarjeta: proximos`, con `title` y `entity: sensor.competiciones` opcionales.
- Los atributos del próximo partido (sensor y `sensor.competiciones`) incluyen ahora las referencias de escudo de local y visitante, de forma compatible. Solo datos archivados, sin descargas nuevas a FBM.

Versión beta para validación en Home Assistant. La estable sigue siendo v0.2.25.

Tras actualizar desde HACS, reinicia Home Assistant y recarga el panel.
