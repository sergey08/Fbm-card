# **FBM Card v0.2.26 · Next matches of every followed team**

## English

- **Next matches of every followed team**: the existing **Próximos partidos** card type now lists the next match of each followed team instead of the round agenda of a single competition, ordered by date and time, with round, crests, competition/group/phase and venue linked to Google Maps. Same look as the other FBM views; the followed team is marked with the soft amber accent used in the standings, and there is a clear empty state. Visual editor for title, language and sensor; existing configurations keep working.
- **Team detail on tap**: tapping any team name opens its detail with statistics (matches, standings and players), reusing the competition view, with a clear way back to the next matches list.
- **Crests fixed at the root**: FBM delivers each crest as an opaque identifier and the archive was discarding it, so there was nothing to paint. The archive now stores the official crest URL (`imagenes.ashx?tipo=escudo`) for fixtures and standings, the sensor serves it in `next_match` and in the ranking, and the card also rescues crests from the followed team's schedule on first load, like the competition agenda already did. No extra FBM downloads.
- The next-match attributes (sensor and `sensor.competiciones`) include the home and away crest references, in a compatible way.

After updating from HACS, restart Home Assistant and reload the panel.

## Español

- **Próximos partidos de todos los equipos seguidos**: el tipo de tarjeta **Próximos partidos** ya existente lista ahora el próximo partido de cada equipo seguido en vez de la agenda por jornadas de una sola competición, ordenados por fecha y hora, con jornada, escudos, competición/grupo/fase y pabellón enlazado a Google Maps. Misma estética que el resto de vistas FBM; el equipo seguido se marca con el acento ámbar suave de la clasificación y hay estado vacío claro. Editor visual de título, idioma y sensor; las configuraciones existentes siguen funcionando.
- **Detalle al tocar el equipo**: tocar el nombre de cualquier equipo abre su detalle con estadísticas (partidos, clasificación y jugadores), reutilizando la vista de competición, con vuelta clara a la lista de próximos partidos.
- **Escudos corregidos de raíz**: FBM entrega cada escudo como identificador opaco y el archivo lo descartaba, así que no había nada que pintar. El archivo guarda ahora la URL oficial del escudo (`imagenes.ashx?tipo=escudo`) en partidos y clasificación, el sensor la sirve en `next_match` y en la clasificación, y la tarjeta también rescata los escudos desde el calendario del equipo seguido en la primera carga, como ya hacía la agenda de competición. Sin descargas nuevas a la FBM.
- Los atributos del próximo partido (sensor y `sensor.competiciones`) incluyen las referencias de escudo de local y visitante, de forma compatible.

Tras actualizar desde HACS, reinicia Home Assistant y recarga el panel.
