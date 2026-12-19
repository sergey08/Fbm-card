# FBM Card — Madrid basketball in Home Assistant

> **Unofficial community project.** Not affiliated with, endorsed by or maintained by the Federación de Baloncesto de Madrid (FBM).

FBM Card combines a Home Assistant integration and Lovelace cards for public FBM basketball data: teams, competitions, fixtures, results, standings, rosters and available player statistics.

- Follow several groups; standings show green/red position arrows versus the previous comparable archived round, a trophy for the leader, ‹ › navigation through past rounds reconstructed from archived results and the followed team's row highlighted in amber (since v0.2.25).
- Next-match sensor and calendar per followed group, plus an `fbm_match_finished` event for automations (since v0.2.25). Archived data only, no extra FBM downloads.
- **Upcoming matches card** (card type **Próximos partidos**, since v0.2.26): the next match of every followed team in one card, ordered by kick-off, with round, date and time, crests, venue linked to Maps and the followed team marked in amber. Tapping a team name opens its team detail (matches, standings and players) with a back button to the list. Minimal YAML:

  ```yaml
  type: custom:fbm-card
  modo_experimental: true
  tipo_tarjeta: proximos
  title: Upcoming matches
  entity: sensor.competiciones
  ```
- Repair issues warn when refresh fails repeatedly, the phase/group changes or archived data goes stale (since v0.2.25).
- Play-by-play with period, team and shirt-number filters; player chart with metric selector.
- Team form at a glance: last five results, streak, scoring averages and per-round chart (since v0.2.24).
- Interface in Spanish and English: automatic from Home Assistant, or force it with `idioma: es|en`.

Install from the default HACS catalogue (**FBM para Home Assistant**), restart Home Assistant, add the integration and follow your first team from **Configure**. Full documentation below in Spanish.

---

# FBM Card — Baloncesto madrileño en Home Assistant

![Logo de FBM Card](assets/fbm-card-logo-readme.svg)

> **Proyecto comunitario no oficial.** No está afiliado, respaldado ni mantenido por la Federación de Baloncesto de Madrid (FBM).

**Versión estable:** v0.2.25.

FBM Card combina una integración de Home Assistant y tarjetas Lovelace para consultar datos públicos de baloncesto FBM: equipos, competiciones, calendarios, resultados, clasificaciones, plantillas y estadísticas disponibles de jugadores. Está pensada para seguir varias competiciones sin descargar repetidamente datos que no han cambiado.

Al confirmar el seguimiento de una competición, se activa su sincronización automática, incluidas las estadísticas. Si la primera descarga es parcial, las siguientes pasadas continúan en segundo plano.

**Actualización de partidos:** al abrir la pestaña «Partidos» se consultan automáticamente los datos si faltan o necesitan refrescarse; no existe un botón de actualización manual. Se conservan filtros y archivo local. Los marcadores se actualizan en pantalla cuando cambia el archivo local, incluso si la sesión FBM ha caducado. Los grupos con resultados recientes pendientes pueden reconsultarse tras 30 minutos, con un máximo de un grupo por turno de cinco minutos.

## Funciones

- Buscar equipos FBM y guardar favoritos; tarjetas independientes de búsqueda, equipo y competición.
- Consultar los datos deportivos desde cuentas de Home Assistant sin privilegios de administrador; las acciones de configuración, diagnóstico y sincronización manual siguen protegidas.
- Seguir varios grupos y consultar clasificaciones, jornadas, enfrentamientos y resultados oficiales.
- Ver la forma de un equipo de un vistazo: últimos cinco resultados, racha, medias de puntos y gráfico por jornada (desde v0.2.24).
- Sensor de próximo partido y calendario por grupo seguido, con evento `fbm_match_finished` para automatizaciones (desde v0.2.25). Solo datos archivados.
- **Tarjeta de próximos partidos** (tipo **Próximos partidos** del editor, desde v0.2.26): el próximo partido de todos los equipos seguidos en una sola tarjeta, ordenados por fecha y hora, con jornada, escudos, pabellón enlazado a Maps y el equipo seguido marcado en ámbar. Al tocar el nombre de un equipo se abre su detalle (partidos, clasificación y jugadores) con botón de vuelta a la lista. Editor visual de título, idioma y sensor; YAML mínimo:

  ```yaml
  type: custom:fbm-card
  modo_experimental: true
  tipo_tarjeta: proximos
  title: Próximos partidos
  entity: sensor.competiciones
  ```
- Flechas de posición en la clasificación, copa para el primero, navegación ‹ › por jornadas pasadas reconstruidas desde resultados archivados y la fila del equipo seguido resaltada en ámbar; avisos de reparación si los datos dejan de refrescarse o cambia la fase (desde v0.2.25).
- Filtros por equipo y dorsal en el jugada a jugada y selector de métrica en el gráfico del jugador (desde v0.2.25).
- Interfaz en español e inglés con idioma automático de Home Assistant (`idioma: auto|es|en`, desde v0.2.25).
- Mostrar escudos de equipos y fotografías de jugadores cuando existan imágenes oficiales verificadas.
- Configurar los ajustes compatibles mediante un editor visual; YAML para opciones avanzadas.
- Archivar datos localmente y actualizar grupos y jugadores de manera incremental.
- Consultar cobertura por grupo: equipos, plantillas archivadas, jugadores con estadísticas completas, pendientes y porcentaje.
- No inventar marcadores, estadísticas, fotografías ni datos ausentes. La disponibilidad depende de FBM.

[Novedades de v0.2.25](RELEASE_0.2.25_NOTES.md) · [Histórico de versiones](docs/releases/)

### Seguir a un jugador

Selecciona **Nombre y apellidos** para buscar directamente en las plantillas ya archivadas de tus competiciones seguidas. Para buscar en el catálogo de equipos de FBM, selecciona **Equipo**.

En el editor de **FBM Card**, elige **Seguir jugador** y busca por **Nombre y apellidos** o por **Equipo**. Selecciona al jugador y guarda la tarjeta. Se muestra su foto si FBM la publica y las métricas de temporada disponibles, incluso sin descargar la competición. **Ver ficha** abre las estadísticas por partido.

El nombre aparece una sola vez, junto a la foto. La tarjeta recupera el nombre oficial del equipo cuando solo se guardó su identificador y FBM o el archivo tienen el dato. El editor de este tipo de tarjeta oculta el campo Título.

### Mapa de tiro y estadísticas

Abre **Mapa de tiro** desde la ficha de un partido con resultado e identificador oficial. La pista distingue aciertos (●) y fallos (×) por equipo. Puedes filtrar por periodo y seleccionar varios jugadores de ambos equipos. Si FBM no publica el nombre, se muestra el dorsal disponible.

Debajo de la pista aparecen los porcentajes y **aciertos/intentos** de cada equipo en tiros de dos, triples y tiros libres. El resumen usa los totales oficiales del partido completo. Los filtros cambian los tiros visibles en la pista. Si hay cero intentos se muestra **0/0** sin porcentaje. La disponibilidad depende de los datos que haya registrado y publicado FBM.

En **Jugadores**, el resumen muestra las métricas de temporada disponibles. Pulsa **Ver ficha** para desplegar las estadísticas de los partidos con datos publicados. Un cero publicado se muestra como tal y los campos ausentes se omiten. Al final de la ficha, el gráfico de puntos por partido muestra una barra por cada encuentro con puntos publicados. Pulsa una barra para ver la fecha, el rival y los puntos.

## Instalación

**FBM Card está disponible en el catálogo predeterminado de HACS.** Busca **FBM para Home Assistant** en Marketplace/HACS. [Inclusión aprobada en HACS](https://github.com/hacs/default/pull/14181).

1. Abre **Marketplace** o **HACS** en Home Assistant y busca **FBM para Home Assistant**.
2. Abre la ficha de la integración, pulsa **Descargar**, selecciona la versión estable y reinicia Home Assistant.
3. Ve a **Ajustes → Dispositivos y servicios → Añadir integración** y selecciona **FBM Card (no oficial)**.
4. En **Configurar → Buscar equipo para seguir su competición**, confirma el acceso de invitado si se solicita, busca el primer equipo y selecciona su grupo.
5. La integración registra automáticamente el módulo Lovelace en modo de almacenamiento. Añade las tarjetas desde el editor visual del panel.

Si ya tenías FBM Card como repositorio personalizado, actualiza la instalación existente desde Marketplace/HACS para conservar tu configuración y tus datos.

### Capturas de pantalla

Imágenes reales de FBM Card funcionando en Home Assistant. El aspecto puede variar según el tema y la versión instalada.

**Añadir una tarjeta desde el panel de control**, sin escribir YAML:

<img src="assets/screenshots/selector-tarjetas.webp" alt="Selector visual de Home Assistant con FBM Card y FBM Competition Card" width="650">

**Buscar un equipo FBM** y crear una tarjeta independiente:

<img src="assets/screenshots/buscador-equipos.webp" alt="Buscador de equipos de FBM Card" width="350">

**Tarjeta de equipo**, con las pestañas Partidos, Clasificación y Jugadores:

<img src="assets/screenshots/tarjeta-equipo.webp" alt="Tarjeta del equipo Grupo Egido Pintobasket Negro mostrando su clasificación" width="350">

**Tarjeta de competición**, con clasificación, resultados de la última jornada y próximos partidos:

<img src="assets/screenshots/tarjeta-competicion-clasificacion.png" alt="Tarjeta de competición FBM con clasificación y resultados de la última jornada, escudos y marcadores" width="350">
<img src="assets/screenshots/tarjeta-competicion-proximos.png" alt="Tarjeta de competición FBM con próximos partidos por jornada, escudos, hora y pabellón" width="350">

**Descargas:** desde v0.2.21 el paquete `fbm.zip` se adjunta a las publicaciones de GitHub. Su contador registra descargas del archivo, no instalaciones únicas; no se recopilan datos de usuarios.

**Actualizaciones:** conserva la identidad invitada y la configuración existente. No elimines ni vuelvas a añadir la integración, ni registres otra vez el dispositivo, solo por actualizar la tarjeta.

## Añadir tarjetas desde el panel de control (sin código)

La forma recomendada de utilizar FBM Card es mediante la interfaz gráfica de Home Assistant:

1. Abre el **panel de control** (dashboard) donde quieras mostrar los equipos o las competiciones.
2. Entra en **Editar panel** y selecciona **Añadir tarjeta**.
3. Abre la pestaña **Por tarjeta** y escribe `fbm` en el buscador.
4. Selecciona **FBM Card**. En **Tipo de tarjeta** puedes elegir **Buscar equipos**, **Competición**, **Equipo fijo**, **Próximos partidos** o **Seguir jugador**. Debajo del selector aparece la descripción del tipo elegido. Para cambiar el equipo de una tarjeta **Equipo fijo**, abre su editor de configuración.

   - **FBM Competition Card**: muestra la competición seleccionada, sus jornadas, clasificación y datos archivados disponibles.
5. Selecciona la tarjeta, configura sus opciones con el **editor visual** y guárdala. Puedes añadir tantas tarjetas independientes como necesites.

**No necesitas pegar código YAML** para añadir las tarjetas. La configuración mediante código se mantiene como alternativa para usuarios avanzados o para copiar una configuración existente.

## Configuración avanzada mediante YAML (opcional)

Los siguientes ejemplos son opcionales. Para una instalación normal, usa **Editar panel → Añadir tarjeta → Por tarjeta**.

**Tarjeta de búsqueda** — encuentra un equipo y copia sus identificadores oficiales:

```yaml
type: custom:fbm-card
modo_experimental: true
tipo_tarjeta: busqueda
title: Buscar equipos FBM
id_tarjeta: buscador_fbm
```

**Tarjeta de equipo fijo** — utiliza los valores oficiales copiados del buscador:

```yaml
type: custom:fbm-card
modo_experimental: true
tipo_tarjeta: equipo
title: Mi equipo
id_tarjeta: mi_equipo
equipo_fijo:
  id: "ID_OFICIAL_DEL_EQUIPO"
  nombre: "Nombre oficial del equipo"
  club: "Club"
  categoria: "Categoría"
  temporada: "26/27"
```

Es preferible configurar la tarjeta de competición desde el editor visual, seleccionando una competición seguida. Las opciones disponibles dependen de la versión instalada. No inventes identificadores de competición.

## Sincronización y cobertura

Desde **v0.2.15**, FBM Card descarga las estadísticas iniciales en lotes consecutivos de hasta cinco jugadores, con medio segundo entre jugadores consultados y dos segundos entre lotes. Al añadir una competición, comienza automáticamente cuando sus plantillas están archivadas. Guarda el progreso de cada lote para continuar tras un reinicio. Ante errores, aumenta la pausa desde diez segundos hasta cinco minutos y reintenta cada lote una vez antes de continuar. Los datos pendientes permanecen visibles en la cobertura y se vuelven a revisar en los ciclos posteriores.

La frecuencia programada se aplica al mantenimiento posterior. La duración de la primera descarga depende de las respuestas del servidor de FBM.

FBM Card guarda los últimos datos archivados y permite actualizar estadísticas de jugadores en lotes limitados. Omite registros completos cuando el número de partidos archivados coincide con las apariciones oficiales y existen puntos por partido. Los jugadores sin apariciones no necesitan consultas de estadísticas de partidos.

La entidad `sensor.competiciones` ofrece el atributo `coverage` con datos por grupo y totales (`teams`, `rosters`, `players`, `complete`, `pending`, `missing_rosters`, `coverage_percent`). El porcentaje mide la **cobertura de las apariciones registradas y archivadas hasta ese momento**, no garantiza que FBM haya publicado estadísticas futuras.

**Validación real (14/11/2026):** cinco grupos seguidos, 30 equipos, 30 plantillas y 321/321 jugadores evaluables completos (100 %) tras una recuperación incremental explícita. Es una fotografía de una instalación concreta, **no un resultado garantizado para todos los usuarios**. La actualización automática tras nuevos partidos sigue pendiente de comprobación.

## Versiones

- **v0.2.24 (estable) · Forma del equipo**

- Nuevo bloque minimizable **Forma del equipo** en la pestaña Partidos de la tarjeta de equipo y del detalle de equipo en la tarjeta de competición.
- Pastillas con los últimos cinco resultados, racha actual, medias de puntos a favor y en contra, diferencia media y balance como local y como visitante.
- Gráfico de barras por jornada: azul para los puntos a favor y rojo para los puntos en contra. Al tocar una barra se muestran la jornada, la fecha, el rival y el marcador exacto.
- Solo se usan partidos con marcador ya archivado; los encuentros sin marcador publicado se omiten y no se inventan datos. Sin descargas nuevas a la FBM.

- **v0.2.23 · Jugada a jugada**

- Pulsa **Jugada a jugada** junto a **Mapa de tiro** en un partido finalizado para ver las acciones de un periodo o del partido completo.
- El equipo local aparece en azul y el visitante en rojo. Cada canasta resalta la cifra que sube en el marcador acumulado.
- Las faltas cometidas muestran el total personal hasta ese momento cuando hay equipo y dorsal numérico.
- En partidos de seis periodos, la tarjeta deduce el cierre si la ventaja alcanza los 50 puntos y el marcador se mantiene hasta el final. El aviso indica el periodo, el reloj y el resultado.
- Las jugadas se consultan al abrir el panel y dependen de la información publicada por la FBM.

- **v0.2.22:** pulsa el nombre del campo para abrir Google Maps con la dirección disponible en la FBM.
- **v0.2.21:** distribución de la integración y sus tarjetas mediante `fbm.zip` en Marketplace, sin telemetría ni cambios funcionales.

- **v0.2.20 (estable):** gráfico interactivo de puntos por partido al final de la ficha de jugador.

- **v0.2.19 (estable):** presentación de Seguir jugador, recuperación del nombre del equipo y guardado inmediato al editar títulos en los demás tipos de tarjeta.

- **v0.2.18 (estable):** selector común de tarjetas y seguimiento de jugadores por nombre o equipo.

- **v0.2.17 (estable):** mapa de tiro, filtros por periodo y jugador, acierto por equipo y fichas de jugadores mejoradas.

- **v0.2.16 (estable):** actualización periódica de calendarios, clasificaciones y plantillas.

- **v0.2.10 (estable):** documentación de instalación visual desde el panel y cuatro capturas reales en README; sin cambios funcionales.

- **v0.2.9 (estable):** mantenimiento de la documentación publicada en Marketplace; sin cambios en la lógica de FBM Card respecto a v0.2.8.

- **v0.2.8 (estable):** actualización en pantalla de marcadores archivados, incluso con sesión FBM caducada, y reintentos automáticos limitados para partidos recientes sin resultado.
- **v0.2.7 (estable):** alta y reconexión de identidad invitada y recuperación de búsquedas de competición tras cortes de conexión.
- **v0.2.6 (estable):** refresco automático al abrir «Partidos» sin botón manual.

- **v0.2.5 (estable):** identifica claramente la integración como «FBM Card (no oficial)» en Home Assistant y en su configuración, sin cambios funcionales.

- **v0.2.4 (estable):** añade el logotipo para la ficha de detalles de Home Assistant y variantes de alta densidad, sin cambios funcionales.

- **v0.2.3 (estable):** incorpora el icono PNG de FBM Card en la integración de Home Assistant, sin modificar la sincronización ni las tarjetas.

- **v0.2.2 (estable):** sincronización incremental de competiciones y estadísticas de jugadores, diagnóstico de cobertura, tarjetas y editor visual, README en español y logo propio. La validación automática tras la próxima jornada sigue pendiente.
- **v0.2.1 (estable):** mantenimiento de numeración y actualización desde Marketplace.
- **v0.2.0 (estable):** búsqueda, favoritos, clasificaciones, calendarios, plantillas, estadísticas e imágenes oficiales verificadas.

Consulta las [pruebas de GitHub Actions](https://github.com/sergey08/Fbm-card/actions). Las pruebas automáticas no sustituyen la validación funcional en Home Assistant.

## Licencia y atribuciones

El código original de FBM Card se publica bajo la [licencia MIT](LICENSE). La licencia cubre el software propio del repositorio, pero **no concede derechos sobre contenidos de terceros** como los escudos de clubes, las fotografías de jugadores, los datos deportivos, la marca FBM ni el servicio/API de Afición FBM o Gesdeportiva. Estos elementos conservan sus respectivos titulares y condiciones de uso.

FBM Card es un proyecto comunitario **no oficial**, independiente de la Federación de Baloncesto de Madrid. El acceso público o como invitado no implica por sí solo autorización para redistribuir datos o reutilizar una API; consultar las condiciones del proveedor.

## Privacidad, limitaciones y soporte

Este proyecto usa datos deportivos públicos y una identidad invitada FBM compartida. No publiques tokens, datos de registro del dispositivo, información personal ni fotografías de jugadores en incidencias públicas. La disponibilidad de datos, rutas e imágenes oficiales puede cambiar. Para comunicar errores, abre una [incidencia en GitHub](https://github.com/sergey08/Fbm-card/issues) indicando versión de Home Assistant, versión de FBM Card, registros anonimizados y pasos para reproducir el problema.

Debajo de cada marcador de la agenda se muestran la hora y el pabellón, o la dirección cuando no consta el nombre del recinto.

La tarjeta `custom:fbm-competition-card` incluye **Clasificación** y **Próximos partidos**. Para abrir directamente la segunda pestaña, usa `initial_tab: upcoming` en YAML o elige **Pestaña inicial** en el editor visual. La agenda usa los partidos archivados en `sensor.competiciones` hasta 60 días atrás y 60 días por delante, con un máximo de 60 encuentros por sentido y grupo. Abre en la jornada del siguiente partido de la competición seleccionada y las flechas permiten recorrer las jornadas archivadas.
