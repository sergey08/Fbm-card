# **FBM Card 0.2.26b3 · Próximos partidos: estética, escudos y detalle (beta)**

## English

- Fixes from real-device validation of v0.2.26b2. The **Próximos partidos** view now matches the look of the other cards: the full amber background on every match is gone; the followed team is marked only with the amber edge and name, as in the standings.
- Crests now show: the sensor enriches `next_match` with archived https crests and the card loads the archived crests (including inline ones) over the local websocket, like the competition agenda. No new FBM downloads.
- Tapping any team name opens its team detail (matches, standings and players) reusing the competition view, with a "‹ Back to upcoming matches" button.

Beta for validation in Home Assistant. The stable release is still v0.2.25.

After updating from HACS, restart Home Assistant and reload the panel.

## Español

- Correcciones tras la validación en real de la v0.2.26b2. La vista **Próximos partidos** usa ahora la misma estética que el resto de tarjetas: fuera el fondo ámbar completo de cada partido; el equipo seguido se marca solo con el borde y el nombre en ámbar, como en la clasificación.
- Escudos visibles: el sensor enriquece `next_match` con los escudos https archivados y la tarjeta carga los escudos archivados (incluidos los internos) por el websocket local, igual que la agenda de competición. Sin descargas nuevas a FBM.
- Al tocar el nombre de cualquier equipo se abre su detalle (partidos, clasificación y jugadores) reutilizando la vista de competición, con botón «‹ Volver a próximos partidos».

Versión beta para validación en Home Assistant. La estable sigue siendo v0.2.25.

Tras actualizar desde HACS, reinicia Home Assistant y recarga el panel.
