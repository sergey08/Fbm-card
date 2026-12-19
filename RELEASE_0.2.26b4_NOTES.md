# **FBM Card 0.2.26b4 · Próximos partidos: escudos visibles (beta)**

## English

- Root-cause fix for the crests that never showed in **Próximos partidos**: FBM delivers each crest as an opaque identifier and the archive discarded it, so the archived crest map stayed empty. The archive now stores the official crest URL (`imagenes.ashx?tipo=escudo`) for fixtures and standings, and the sensor serves it in `next_match` and in the ranking.
- The card also rescues crests from the followed team's schedule when the archive does not have them yet, exactly like the competition agenda, so crests show from the first load after updating.

Beta for validation in Home Assistant. The stable release is still v0.2.25.

After updating from HACS, restart Home Assistant and reload the panel.

## Español

- Corrección de raíz de los escudos que no se veían en **Próximos partidos**: FBM entrega cada escudo como identificador opaco y el archivo lo descartaba, así que el mapa de escudos archivados quedaba vacío. Ahora el archivo guarda la URL oficial del escudo (`imagenes.ashx?tipo=escudo`) en partidos y clasificación, y el sensor la sirve en `next_match` y en la clasificación.
- La tarjeta además rescata los escudos desde el calendario del equipo seguido cuando el archivo aún no los tiene, exactamente igual que la agenda de competición, para que se vean desde la primera carga tras actualizar.

Versión beta para validación en Home Assistant. La estable sigue siendo v0.2.25.

Tras actualizar desde HACS, reinicia Home Assistant y recarga el panel.
