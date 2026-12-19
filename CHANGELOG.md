# Changelog

## v0.2.26b4 — Próximos partidos: escudos visibles (beta)

- Corrección de raíz de los escudos que no se veían en «Próximos partidos»: FBM entrega cada escudo como identificador opaco y el archivo lo descartaba, así que el mapa de escudos archivados quedaba vacío. Ahora el archivo guarda la URL oficial del escudo (`imagenes.ashx?tipo=escudo`) en fixtures y clasificación, y el sensor la sirve en `next_match` y en la clasificación.
- La tarjeta además rescata los escudos desde el calendario del equipo seguido cuando el archivo aún no los tiene, exactamente igual que la agenda de competición, para que se vean desde la primera carga tras actualizar.

## v0.2.26b3 — Próximos partidos: estética, escudos y detalle (beta)

- La vista «Próximos partidos» usa la misma estética que el resto de tarjetas: fuera el fondo ámbar completo de cada partido; el equipo seguido se marca solo con el borde y el nombre en ámbar, como en la clasificación.
- Escudos visibles: el sensor enriquece `next_match` con los escudos https archivados y la tarjeta carga los escudos archivados (incluidos los internos) por el websocket local, igual que la agenda de competición. Sin descargas nuevas a FBM.
- El nombre de cada equipo abre su detalle con estadísticas (partidos, clasificación y jugadores) reutilizando la vista de competición, con botón «‹ Volver a próximos partidos».

## v0.2.26b2 — Corrección «Illegal constructor» (beta)

- La vista de próximos partidos se registra ahora como elemento personalizado (`fbm-next-matches-card`) y se crea con `document.createElement`; en la b1 se construía directamente sin registrar y el editor mostraba «Illegal constructor». Test de regresión del registro.

## v0.2.26b1 — Tarjeta de próximos partidos (beta)

- El tipo «Próximos partidos» muestra ahora el próximo partido de todos los equipos seguidos (antes, la agenda de una sola competición), ordenados por fecha y hora, con jornada, escudos, competición/grupo/fase y pabellón enlazado a Maps; equipo seguido resaltado en ámbar y estado vacío claro. Editor visual de título, idioma y sensor.
- Los atributos del próximo partido (sensor y `sensor.competiciones`) incluyen ahora las referencias de escudo de local y visitante, de forma compatible.

## v0.2.25 — Próximo partido, flechas e inglés

- Sensor de próximo partido y calendario por grupo seguido (rival, jornada, pabellón, dirección y enlace a Maps), con evento `fbm_match_finished` al finalizar un partido con marcador. Solo datos archivados, sin descargas nuevas.
- Flechas verdes/rojas de posición en la clasificación respecto a la jornada anterior comparable y copa para el primero, con columna de posición alineada y la fila del equipo seguido resaltada en ámbar.
- Navegación ‹ › por jornadas pasadas de la clasificación, reconstruidas desde resultados archivados (2 puntos por victoria, 1 por derrota), con flechas de evolución por jornada y sin jornadas futuras.
- Avisos de reparación en HA por fallos de refresco repetidos, cambio de fase/grupo o snapshot obsoleto; se limpian al refrescar bien.
- Filtros por equipo y dorsal en el jugada a jugada y selector de métrica en el gráfico de la ficha de jugador.
- Interfaz en inglés con idioma automático de Home Assistant (`idioma: auto|es|en`).

## v0.2.24 — Forma del equipo

- Bloque minimizable «Forma del equipo» en la pestaña Partidos: últimos cinco resultados, racha, medias de puntos a favor/en contra, diferencia media y balance local/visitante.
- Gráfico azul/rojo por jornada con detalle de fecha, rival y marcador al tocar una barra. Solo partidos con marcador archivado; sin descargas nuevas.

## v0.2.23 — Jugada a jugada

- Pulsa **Jugada a jugada** junto a **Mapa de tiro** en un partido finalizado para ver las acciones de un periodo o del partido completo.
- El equipo local aparece en azul y el visitante en rojo. Cada canasta resalta la cifra que sube en el marcador acumulado.
- Las faltas cometidas muestran el total personal hasta ese momento cuando hay equipo y dorsal numérico.
- En partidos de seis periodos, la tarjeta deduce el cierre si la ventaja alcanza los 50 puntos y el marcador se mantiene hasta el final. El aviso indica el periodo, el reloj y el resultado.
- Las jugadas se consultan al abrir el panel y dependen de la información publicada por la FBM.

## v0.2.22 — Español

- Pulsa el nombre del campo en la agenda, los próximos partidos o los resultados para abrir Google Maps.
- La búsqueda incluye la dirección cuando la FBM la proporciona. Si falta el nombre del campo, puedes pulsar la dirección.

## v0.2.21 — Español

- Distribución de la integración y tarjeta mediante `fbm.zip` en Marketplace, con contador público de descargas de GitHub y sin telemetría.
- Validación del contenido íntegro del paquete y protección de los contadores existentes.
- Sin cambios funcionales ni de formato de los datos archivados.

## v0.2.20 — Español

- La ficha del jugador incluye al final un gráfico de puntos por partido. Al seleccionar una barra, se muestran la fecha, el rival y los puntos.
- Se incluyen los ceros publicados por FBM y se omiten los partidos sin dato de puntos.

## v0.2.19 — Español

- «Seguir jugador» muestra el nombre una sola vez, junto a la foto. Se ocultan el campo Título y el recuento de jugadores.
- Las tarjetas guardadas solo con el identificador del equipo recuperan su nombre oficial de la plantilla, la ficha del jugador o la clasificación archivada cuando está disponible.
- En las demás tarjetas, Guardar se activa al escribir o borrar el título, sin salir del campo.

## v0.2.18 — Español

- Un único selector de FBM Card con cinco tipos ordenados y descritos: Buscar equipos, Competición, Equipo fijo, Próximos partidos y Seguir jugador.
- Búsqueda de jugadores por nombre o por equipo. La búsqueda por nombre combina FBM, el archivo y las plantillas de los equipos fijados en el panel, también cuando la elección se guardó en el navegador.
- Seguir jugador muestra desde el inicio los datos de temporada disponibles, incluso sin descargar la competición. Ver ficha abre el detalle por partido.
- El equipo fijo se cambia desde su editor de configuración.

## v0.2.17 — Español

- Mapa de tiro para partidos con marcador e identificador oficial. Consulta bajo demanda en Afición FBM, con aciertos y fallos en la pista.
- Filtros por periodo y selección múltiple de jugadores por equipo. Se usa el dorsal cuando falta el nombre.
- Resumen oficial de aciertos, intentos y porcentaje para tiros de dos, triples y tiros libres por equipo.
- Seis métricas de temporada disponibles en el resumen del jugador. La ficha desplegada muestra los partidos con estadísticas publicadas. Se conservan los ceros y se ocultan los campos ausentes.

## v0.2.16 — English / Español

- Recheck quiet group calendars and standings every six hours and refresh rosters daily. Changed rosters reopen paced downloads for missing player statistics.
- Revisar calendario y clasificación de grupos sin actividad cada seis horas y plantillas a diario. Los cambios de plantilla reactivan la descarga gradual de estadísticas pendientes.

## v0.2.15 — English

- Replace historical decompiled excerpts in the protocol and followed-group documentation with independently written API references, following the HACS review.
- Download initial competition player statistics in consecutive five-player batches, paced by two-second pauses and the existing per-player delay.
- Start after following, startup or roster refresh. Persist initial progress separately from maintenance, resume after restart and stop on unload or unfollow.
- Back off progressively on errors, retry each failed batch once, then continue with other players. Incomplete data remain visible and eligible for subsequent scheduled retries.

## v0.2.15 — Español

- Sustituye extractos descompilados de la documentación de protocolo y grupos seguidos por referencias de API redactadas con palabras propias, siguiendo la revisión de HACS.
- Descarga inicial de estadísticas de la competición con lotes consecutivos de cinco jugadores, pausas de dos segundos y la espera existente entre jugadores.
- Inicio al seguir una competición, arrancar la integración o actualizar las plantillas. Progreso persistente independiente del mantenimiento, reanudación tras reinicio y parada al descargar la integración o dejar de seguir el grupo.
- Espera creciente ante errores y un reintento por lote fallido antes de continuar. Los datos incompletos permanecen visibles y se reintentan en las pasadas programadas posteriores.

## v0.2.14 · English

- Recent results show the latest matchday with published scores, using the shared scoreboard and official crests.

## v0.2.14 · Español

- Últimos resultados muestra la jornada más reciente con marcadores publicados y utiliza el marcador compartido y los escudos oficiales disponibles.

## v0.2.13 · English

- Add an upcoming games tab to the competition card using archived fixtures.

- Compare archived final scores with the games played in official standings by team.

- Automatic calendar refresh queries the entire sporting year of the followed group.

- Confirming a new competition enables background synchronization and retries automatically.

- Competition refresh reports partial progress when a roster download fails.
- A group awaiting standings no longer blocks statistics downloads for other groups after a restart.
- Roster downloads save each completed team immediately. When the results are unchanged, subsequent incremental passes request only missing rosters.

## v0.2.13 · Español

- La tarjeta de competiciones incluye una pestaña de próximos partidos basada en el calendario archivado.

- Se comparan los marcadores finales archivados con los partidos jugados de cada equipo según la clasificación oficial.

- La actualización automática del calendario consulta todo el año deportivo del grupo seguido.

- Confirmar una competición nueva activa automáticamente la sincronización en segundo plano y sus reintentos.

- La actualización de la competición indica un estado parcial si falla la descarga de alguna plantilla.
- Un grupo pendiente de clasificación deja avanzar la descarga de estadísticas de los demás grupos después de un reinicio.
- Se guarda cada plantilla al terminar su descarga. Si los resultados no cambian, las siguientes pasadas incrementales solo consultan las plantillas que faltan.
