const FBM_TEAM_CONTENT_STYLES = `
      .fbm-position{display:inline-flex;align-items:center;gap:2px;min-width:3.9em}
      /* Followed team row: amber accent, distinct from the primary
         colour and the leader, readable on light and dark themes. */
      .fbm-current-team{background:color-mix(in srgb,#f59e0b 26%,var(--card-background-color,#fff))!important;box-shadow:inset 4px 0 #f59e0b}
      .fbm-current-team .fbm-standing-name,.fbm-current-team .team{font-weight:800}
      .fbm-position-number{flex:0 0 1.5em;text-align:right;font-variant-numeric:tabular-nums}
      .fbm-position-icon{flex:0 0 2.2em;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}
      .fbm-round-nav{display:flex;align-items:center;justify-content:center;gap:14px;margin:8px 0 2px}
      .fbm-round-nav button{width:38px;height:38px;border-radius:50%;border:1px solid var(--divider-color,#bbb);background:var(--card-background-color,transparent);color:inherit;font-size:1.15rem;cursor:pointer}
      .fbm-round-nav button:disabled{opacity:.3;cursor:default}
      .fbm-round-nav span{font-weight:700;min-width:9.5em;text-align:center}
      .fbm-player-person{display:flex;align-items:center;gap:8px;min-width:0}
      .fbm-player-photo{width:38px;height:38px;flex:0 0 38px;border-radius:50%;object-fit:cover;background:var(--secondary-background-color,#eee)}
      .fbm-fixture-side{display:flex;align-items:center;gap:7px;min-width:0}
      .fbm-fixture-side.fbm-fixture-away{justify-content:flex-end}
      .fbm-fixture-side.fbm-fixture-away img{order:2}
      .fbm-fixture-logo{width:25px;height:25px;flex:0 0 25px;object-fit:contain}
      .fbm-fixture-side span{font-size:.82rem;font-weight:600;overflow-wrap:anywhere}
      .fbm-fixture-side.fbm-fixture-away span{text-align:right}
      .fbm-match-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:8px}
      .fbm-match-actions .fbm-action{min-width:0;white-space:normal;overflow-wrap:anywhere}
      .fbm-match-actions .fbm-action[aria-expanded=true]{outline:1px solid var(--primary-color);color:var(--primary-color)}
      .fbm-timeline{margin-top:10px;text-align:left}
      .fbm-timeline select{padding:6px;color:inherit;background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:7px}
      .fbm-closed{padding:9px 10px;border-left:3px solid var(--primary-color);font-weight:600;line-height:1.45;background:var(--secondary-background-color)}
      .fbm-events{margin-top:6px;overflow-wrap:anywhere}
      .fbm-event{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px;align-items:center;font-size:.84rem;padding:8px 2px;border-top:1px solid var(--divider-color);font-variant-numeric:tabular-nums}
      .fbm-event[data-side="local"]{--team-color:color-mix(in srgb,#1685ff 65%,var(--primary-text-color))}
      .fbm-event[data-side="visitante"]{--team-color:color-mix(in srgb,#ff4545 65%,var(--primary-text-color))}
      .fbm-event[data-side]{color:var(--team-color);border-inline-start:3px solid var(--team-color);padding-inline-start:6px}
      .fbm-event small{display:block;overflow-wrap:anywhere}
      .fbm-event strong{white-space:nowrap;color:var(--primary-text-color)}
      .fbm-score-up{background:var(--team-color);color:var(--card-background-color,#fff);padding:2px 4px;border-radius:5px;font-weight:800}


      .fbm-form{margin-top:12px;border:1px solid var(--divider-color,#ddd);border-radius:14px;padding:12px;background:var(--secondary-background-color,#f5f5f5)}
      .fbm-form-header{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
      .fbm-form-toggle{display:flex;align-items:center;gap:7px;border:0;background:transparent;color:var(--primary-text-color);font:inherit;font-weight:700;cursor:pointer;padding:2px}
      .fbm-form-chevron{transition:transform .15s ease;color:var(--secondary-text-color)}
      .fbm-form-toggle[aria-expanded="false"] .fbm-form-chevron{transform:rotate(-90deg)}
      .fbm-form-pills{display:flex;align-items:center;gap:5px}
      .fbm-form-pill{width:24px;height:24px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:.72rem;font-weight:800;color:#fff}
      .fbm-form-pill-v{background:#2e9e5b}.fbm-form-pill-d{background:#d9534f}.fbm-form-pill-e{background:#8a8a8a}
      .fbm-form-body{margin-top:12px}
      .fbm-form-body[hidden]{display:none}
      .fbm-form-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;text-align:center}
      .fbm-form-stats .fbm-stat{background:var(--card-background-color,#fff);align-items:center}
      .fbm-form-pf{color:#268bdf}.fbm-form-pc{color:#d9534f}.fbm-form-diff{color:#2e9e5b}
      .fbm-form-legend{display:flex;gap:14px;margin-top:14px;font-size:.75rem;color:var(--secondary-text-color)}
      .fbm-form-legend i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:5px}
      .fbm-form-scroll{overflow-x:auto;margin-top:6px}
      .fbm-form-bars{display:flex;gap:7px;min-width:min-content}
      .fbm-form-game{flex:1 0 42px;display:grid;grid-template-rows:104px auto;gap:5px;justify-items:center;color:var(--secondary-text-color);background:transparent;border:0;padding:0;font:inherit;font-size:.72rem;cursor:pointer}
      .fbm-form-game[aria-pressed="true"]{color:var(--primary-text-color);font-weight:700}
      .fbm-form-track{display:flex;align-items:flex-end;justify-content:center;gap:2px;width:100%;border-bottom:1px solid var(--divider-color,#888)}
      .fbm-form-bar{display:block;width:9px;min-height:2px;border-radius:3px 3px 0 0}
      .fbm-form-bar-pf{background:#268bdf}.fbm-form-bar-pc{background:#d9534f}
      .fbm-form-game[aria-pressed="true"] .fbm-form-bar-pf{background:#e98316}
      .fbm-form-caption{margin:8px 0 0;color:var(--secondary-text-color);overflow-wrap:anywhere;font-size:.82rem}
      .fbm-form-splits{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;font-size:.82rem}
      .fbm-form-split{display:flex;justify-content:space-between;gap:8px;background:var(--card-background-color,#fff);border-radius:10px;padding:9px 11px}
      .fbm-form-split span{color:var(--secondary-text-color)}
      @media(max-width:420px){.fbm-form-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
      .fbm-points-chart{margin-top:12px}
      .fbm-points-scroll{overflow-x:auto;padding:4px;border:1px solid var(--divider-color,#888);border-radius:12px}
      .fbm-points-bars{display:flex;gap:8px;min-width:min-content;padding:6px}
      .fbm-points-game{flex:1 0 44px;display:grid;grid-template-rows:122px auto;gap:6px;justify-items:center;color:var(--secondary-text-color,#888);background:transparent;border:0;padding:0;font:inherit;cursor:pointer}
      .fbm-points-game[aria-pressed="true"]{color:var(--primary-text-color);font-weight:700}
      .fbm-points-track{display:flex;align-items:flex-end;justify-content:center;width:100%;border-bottom:1px solid var(--divider-color,#888);background:repeating-linear-gradient(to top,transparent 0,transparent calc(25% - 1px),var(--divider-color,#888) 25%)}
      .fbm-points-bar{position:relative;width:52%;height:var(--fbm-points-height);min-height:2px;border-radius:5px 5px 0 0;background:#268bdf}
      .fbm-points-game[aria-pressed="true"] .fbm-points-bar{background:#e98316}
      .fbm-points-value{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);color:var(--primary-text-color);font-weight:700}
      .fbm-points-caption{margin:7px 0 0;color:var(--secondary-text-color);overflow-wrap:anywhere}
      .fbm-shot-panel{margin-top:8px}
      .fbm-shot-filters{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
      .fbm-shot-filters select{max-width:100%;color:var(--primary-text-color);background:var(--card-background-color);padding:5px}
      .fbm-shot-court{position:relative;aspect-ratio:640/380;color:var(--secondary-text-color,#888)}
      .fbm-shot-lines{position:absolute;inset:0;width:100%;height:100%}
      .fbm-shot-players{margin:8px 0}
      .fbm-shot-players fieldset{margin:6px 0;border:1px solid var(--divider-color,#888);min-width:0}
      .fbm-shot-players label{display:flex;align-items:center;gap:8px;padding:5px 0;overflow-wrap:anywhere}
      .fbm-shot-summary{margin-top:12px}
      .fbm-shot-summary-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;text-align:center}
      .fbm-shot-summary-row > div{display:grid;justify-items:center;gap:5px}
      .fbm-shot-ring{display:grid;place-items:center;width:min(100%,64px);aspect-ratio:1;border-radius:50%;background:conic-gradient(var(--shot-color) var(--shot-rate),var(--divider-color,#bbb) 0)}
      .fbm-shot-ring strong{display:grid;place-items:center;width:74%;aspect-ratio:1;border-radius:50%;background:var(--card-background-color,#fff);font-size:.85rem}
      .fbm-shot-mark{position:absolute;transform:translate(-50%,-50%);font-size:1.05rem;font-weight:700;line-height:1;z-index:1}
      .fbm-shot-local{color:#268bdf}
      .fbm-shot-away{color:#e98316}
      .fbm-venue-link{color:var(--primary-color);text-decoration:underline}
      .fbm-fixture-list{display:grid;gap:9px;margin-top:10px}
      .fbm-fixture{border:1px solid var(--divider-color,#ddd);border-radius:12px;padding:11px;background:var(--card-background-color,#fff)}
      .fbm-fixture-teams{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:9px}
      .fbm-fixture-teams span{min-width:0;overflow-wrap:anywhere;font-weight:600;font-size:.83rem}
      .fbm-fixture-teams span:last-child{text-align:right}
      .fbm-fixture-score{font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--primary-color,#1976d2);font-size:1rem}
      .fbm-roster{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:12px;margin:12px 0}
      .fbm-player{min-width:0;border:1px solid var(--divider-color,#ddd);border-radius:14px;padding:14px;background:var(--card-background-color,#fff);box-shadow:0 2px 8px rgba(0,0,0,.04)}
      .fbm-player-open{grid-column:1/-1;border-color:var(--primary-color,#1976d2)}
      .fbm-player-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}
      .fbm-player-identity{min-width:0;display:flex;flex-direction:column;gap:3px}
      .fbm-player-name{font-size:.93rem;line-height:1.35;overflow-wrap:anywhere}
      .fbm-player-caption{color:var(--secondary-text-color,#737373);font-size:.79rem;line-height:1.4}
      ha-card .fbm-action{flex-shrink:0;border:1px solid var(--divider-color,#ddd);border-radius:10px;padding:8px 12px;background:var(--secondary-background-color,#f5f5f5);color:var(--primary-text-color,#222);font-weight:600;font-size:.82rem;cursor:pointer}
      ha-card .fbm-action:hover{border-color:var(--primary-color,#1976d2)}
      ha-card .fbm-action-primary{margin:10px 0;background:var(--primary-color,#1976d2);color:var(--text-primary-color,#fff);border-color:transparent}
      ha-card .fbm-action:disabled{opacity:.5;cursor:wait}
      .fbm-stat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:8px}
      .fbm-stat{min-width:0;display:flex;flex-direction:column;gap:4px;padding:9px;border-radius:10px;background:var(--secondary-background-color,#f5f5f5)}
      .fbm-stat-primary{background:color-mix(in srgb,var(--primary-color,#1976d2) 10%,var(--card-background-color,#fff))}
      .fbm-stat-label{color:var(--secondary-text-color,#666);font-size:.73rem;line-height:1.2}
      .fbm-stat-value{font-size:1.08rem;line-height:1.2;font-variant-numeric:tabular-nums}
      .fbm-player-detail{margin-top:14px;padding-top:12px;border-top:1px solid var(--divider-color,#ddd)}
      .fbm-subheading{font-size:.92rem;margin:14px 0 10px}
      .fbm-match{border:1px solid var(--divider-color,#ddd);border-radius:12px;padding:12px;margin:10px 0}
      .fbm-match-header{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 10px;margin-bottom:10px}
      .fbm-match-header strong{font-size:.85rem;overflow-wrap:anywhere}
      .fbm-match-grid{grid-template-columns:repeat(auto-fit,minmax(80px,1fr))}
      @media(max-width:420px){.fbm-roster{grid-template-columns:minmax(0,1fr)}.fbm-player{padding:11px}.fbm-stat-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.fbm-match-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.fbm-player-header{gap:8px}.fbm-player-name{font-size:.86rem}}
`;

function fbmFixtureDateKey(value) {
  if (typeof value !== "string") return "";
  const parts = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  return parts ? `${parts[3]}-${parts[2]}-${parts[1]}` : value;
}

function fbmCrestKey(name) {
  return typeof name === "string" ? name.trim().toUpperCase() : "";
}

// Interface language: config `idioma: auto|es|en` (default auto follows
// the Home Assistant user language; anything else falls back to Spanish,
// the language of the FBM data itself).
const FBM_I18N_EN = {
  "Partidos": "Matches", "Clasificación": "Standings", "Jugadores": "Players",
  "Equipo": "Team", "Pos.": "Pos.", "PJ": "P", "G": "W", "Pts": "Pts",
  "Jugada a jugada": "Play by play", "Mapa de tiro": "Shot map",
  "Forma del equipo": "Team form", "Últimos 5": "Last 5", "Racha": "Streak",
  "Puntos a favor": "Points for", "En contra": "Against",
  "Diferencia": "Difference", "A favor": "For", "por partido": "per game",
  "Como local": "At home", "Como visitante": "Away", "Próximo:": "Next:",
  "Ver ficha": "View profile", "Cerrar ficha": "Close profile",
  "Partidos con estadísticas": "Games with stats",
  "Puntos por partido": "Points per game", "Puntos": "Points",
  "Asist.": "Ast.", "Faltas": "Fouls", "F. recib.": "F. drawn",
  "Rebotes": "Rebounds", "Reb. def.": "Def. reb.", "Reb. of.": "Off. reb.",
  "Recup.": "Steals", "Pérdidas": "Turnovers", "Valoración": "Rating",
  "Puntos totales": "Total points", "Min/partido": "Min/game",
  "Faltas/partido": "Fouls/game", "Puntos/partido": "Points/game",
  "Consultar estadísticas por partido": "Load per-game stats",
  "Rival sin indicar": "Opponent not listed", "Fecha pendiente": "Date pending",
  "Partido completo": "Full game", "Todos los equipos": "All teams",
  "Todos los jugadores": "All players", "Equipo del filtro": "Team filter",
  "Jugador del filtro": "Player filter", "Periodo del partido": "Game period",
  "Marcador cerrado": "Score closed", "de diferencia": "point margin",
  "Entra": "In", "Sale": "Out", "Tiro libre +1": "Free throw +1",
  "Canasta +2": "Basket +2", "Triple +3": "Three-pointer +3",
  "Falta cometida": "Foul committed", "Falta recibida": "Foul drawn",
  "Tiro libre fallado": "Missed free throw",
  "Tiro de dos fallado": "Missed two-pointer",
  "Triple fallado": "Missed three-pointer", "Un tiro libre": "One free throw",
  "Dos tiros libres": "Two free throws", "Tres tiros libres": "Three free throws",
  "Tiempo muerto solicitado": "Timeout requested",
  "Tiempo muerto cancelado": "Timeout cancelled",
  "Inicio del periodo": "Period start", "Fin del periodo": "Period end",
  "Inicio del partido": "Game start", "Fin del partido": "Game end",
  "Consultando jugadas…": "Loading plays…",
  "La FBM no ha publicado jugadas para este partido.": "FBM has not published plays for this game.",
  "No se pudieron cargar las jugadas. Cierra y vuelve a abrir para reintentar.":
    "Plays could not be loaded. Close and reopen to retry.",
  "Clasificación del grupo actual": "Current group standings",
  "Jornada actual": "Current round",
  "Jornada anterior": "Previous round",
  "Jornada siguiente": "Next round",
  "No hay clasificación disponible.": "No standings available.",
  "Partidos del grupo": "Group matches", "Partidos del equipo": "Team matches",
  "Ver solo mi equipo": "Show only my team", "Ver todo el grupo": "Show whole group",
  "No hay partidos que coincidan con la selección.": "No matches for this selection.",
  "Volver a la búsqueda": "Back to search",
  "‹ Volver a próximos partidos": "‹ Back to upcoming matches", "Sin equipo seleccionado": "No team selected",
  "★ Quitar de favoritos": "★ Remove from favourites",
  "☆ Añadir a favoritos": "☆ Add to favourites",
  "Seleccionar equipo": "Select team", "Seleccionar equipo:": "Select team:",
  "Consultar ficha oficial en FBM": "View official FBM page",
  "No hay partidos disponibles.": "No matches available.", "Pendiente": "Pending",
  "Título": "Title", "Tipo de tarjeta": "Card type",
  "Buscar equipos": "Search teams", "Competición": "Competition",
  "Equipo fijo": "Fixed team", "Próximos partidos": "Upcoming matches",
  "Seguir jugador": "Follow player", "Selecciona un tipo": "Select a type",
  "Sensor de competiciones": "Competitions sensor",
  "Pestaña inicial": "Initial tab", "Competición inicial": "Initial competition",
  "Buscar por": "Search by", "Nombre y apellidos": "Full name",
  "Opciones avanzadas": "Advanced options", "Idioma": "Language",
  "Automático (Home Assistant)": "Automatic (Home Assistant)",
  "Español": "Spanish", "Inglés": "English",
  "Elige el equipo con el buscador de abajo.": "Choose the team with the search below.",
  "Jornada sin indicar": "Round not listed", "Hora por confirmar": "Time to confirm",
  "Local sin indicar": "Home team not listed",
  "Visitante sin indicar": "Away team not listed",
  "Métrica del gráfico": "Chart metric",
  "No hay próximos partidos de los equipos seguidos.":
    "No upcoming matches for the followed teams.",
  "No hay competiciones archivadas disponibles.":
    "No archived competitions available.",
  "Tu equipo": "Your team"
};
function fbmLanguage(config, hass) {
  const forced = config?.idioma;
  if (forced === "es" || forced === "en") return forced;
  const raw = hass?.language || hass?.locale?.language || "es";
  return String(raw).toLowerCase().split("-")[0] === "en" ? "en" : "es";
}
function fbmTranslateText(text) {
  const trimmed = text.trim();
  if (!trimmed) return text;
  let out = FBM_I18N_EN[trimmed];
  if (!out) {
    out = trimmed
      .replace(/^Periodo (\d+)$/, "Period $1")
      .replace(/^Jornada (\d+)$/, "Round $1")
      .replace(/^(\d+) acciones$/, "$1 actions")
      .replace(/^(\d+) jugadores · Datos oficiales FBM$/, "$1 players · Official FBM data")
      .replace(/^Temporada (.+)$/, "Season $1")
      .replace(/^Equipo configurado: (.+)$/, "Configured team: $1")
      .replace(/^Partidos con estadísticas \((\d+)\)$/, "Games with stats ($1)")
      .replace(/^Actualizado: (.+)$/, "Updated: $1")
      .replace(/^Tu equipo: (.+)$/, "Your team: $1");
    if (out === trimmed) return text;
  }
  return text.replace(trimmed, out);
}
function fbmTranslateTree(root, language) {
  if (language !== "en" || !root) return;
  const walk = node => {
    if (!node) return;
    if (node.nodeType === 3) { node.textContent = fbmTranslateText(node.textContent); return; }
    for (const attr of ["aria-label", "title", "placeholder"]) {
      const value = node.getAttribute?.(attr);
      if (value) node.setAttribute(attr, fbmTranslateText(value));
    }
    for (const child of [...(node.childNodes || [])]) walk(child);
  };
  walk(root);
}
// Position cell: trophy for the leader, green/red arrow when the archived
// snapshots show a climb/drop versus the previous comparable round.
function fbmPositionContent(create, team) {
  // Fixed-width number plus an always-present icon slot, so team names
  // stay aligned whether the row shows a trophy, an arrow or nothing.
  const wrap = create("span", "", "fbm-position");
  wrap.append(create("span", String(team.posicion ?? "—"),
    "fbm-position-number"));
  const slot = create("span", "", "fbm-position-icon");
  if (team.posicion === 1) {
    const cup = create("span", "🏆", "fbm-cup");
    cup.setAttribute("aria-label", "Primero");
    cup.title = "Primero";
    slot.append(cup);
  }
  const delta = team.delta_posicion;
  if (Number.isInteger(delta) && delta !== 0) {
    const up = delta > 0;
    const arrow = create("span", up ? "↑" : "↓",
      up ? "fbm-pos-up" : "fbm-pos-down");
    arrow.setAttribute("style", "color:" + (up ? "#2e9e5b" : "#d9534f") +
      ";font-weight:800");
    arrow.title = (up ? "Sube " : "Baja ") + Math.abs(delta) +
      (Math.abs(delta) === 1 ? " puesto" : " puestos") +
      " respecto a la jornada anterior";
    arrow.setAttribute("aria-label", arrow.title);
    slot.append(arrow);
  }
  wrap.append(slot);
  return wrap;
}

// Round navigation for standings: null means the current official
// table; past rounds come from archived results (standings_by_round).
// The right arrow is disabled on the current round: no future rounds.
function fbmRankingRoundNav(create, byRound, selected, onSelect) {
  const rounds = (Array.isArray(byRound) ? byRound : [])
    .filter(item => Number.isInteger(item?.jornada) &&
      Array.isArray(item.clasificacion))
    .sort((a, b) => a.jornada - b.jornada);
  if (!rounds.length) return null;
  const nav = create("div", "", "fbm-round-nav");
  const index = selected == null ? -1
    : rounds.findIndex(item => item.jornada === selected);
  const prev = create("button", "‹");
  prev.type = "button";
  prev.setAttribute("aria-label", "Jornada anterior");
  prev.disabled = index === 0;
  prev.addEventListener("click", () => onSelect(
    index === -1 ? rounds.at(-1).jornada : rounds[index - 1].jornada));
  const label = create("span",
    selected == null ? "Jornada actual" : "Jornada " + selected);
  const next = create("button", "›");
  next.type = "button";
  next.setAttribute("aria-label", "Jornada siguiente");
  next.disabled = selected == null;
  next.addEventListener("click", () => onSelect(
    index >= rounds.length - 1 ? null : rounds[index + 1].jornada));
  nav.append(prev, label, next);
  return nav;
}
function fbmRankingRoundRows(byRound, selected, fallback) {
  if (selected == null) return fallback;
  const round = (Array.isArray(byRound) ? byRound : [])
    .find(item => item?.jornada === selected);
  return Array.isArray(round?.clasificacion) ? round.clasificacion : fallback;
}

function fbmFixtureCrestRange(matches) {
  const dates = matches.map(match => fbmFixtureDateKey(match.fecha))
    .filter(date => /^\d{4}-\d{2}-\d{2}$/.test(date)).sort();
  if (!dates.length) return null;
  const desde = dates[0];
  const end = Math.min(Date.parse(dates.at(-1)), Date.parse(desde) + 125 * 86400000);
  return Number.isFinite(end) ? { desde, hasta: new Date(end).toISOString().slice(0, 10) } : null;
}

function fbmAddFixtureCrests(view, crests, matches) {
  for (const match of matches) {
    for (const side of ["local", "visitante"]) {
      const name = fbmCrestKey(match[side]);
      const image = match["img_" + side] || view._apkCrestUrl(match["escudo_" + side]);
      if (name && image && !crests[name]) crests[name] = image;
    }
  }
}

function renderFBMShotSummary(view, panel, match, statistics) {
  if (!statistics) return;
  const section = view._element("section", "", "fbm-shot-summary");
  section.append(view._element("h4", "Acierto por equipo · Partido completo", "fbm-subheading"));
  for (const side of ["local", "visitante"]) {
    if (!statistics[side]) continue;
    section.append(view._element("h5", match[side], "fbm-subheading"));
    const row = view._element("div", "", "fbm-shot-summary-row");
    for (const [kind, label] of [["2p", "Tiros de 2"], ["3p", "Triples"], ["1p", "Tiros libres"]]) {
      const stat = statistics[side][kind];
      const cell = view._element("div");
      cell.append(view._element("span", label, "fbm-player-caption"));
      if (!stat) {
        cell.append(view._element("span", "Sin datos", "fbm-player-caption"));
      } else {
        const rate = stat.intentos ? Math.round(100 * stat.aciertos / stat.intentos) : 0;
        const ring = view._element("div", "", "fbm-shot-ring");
        ring.setAttribute("style", "--shot-rate:" + rate + "%;--shot-color:" +
          (side === "local" ? "#268bdf" : "#e98316"));
        ring.append(view._element("strong", stat.intentos ? rate + "%" : "—"));
        cell.append(ring, view._element("span", stat.aciertos + "/" + stat.intentos, "fbm-player-caption"));
      }
      row.append(cell);
    }
    section.append(row);
  }
  panel.append(section);
}

function renderFBMShotMap(view, container, match) {
  const button = view._element("button", "Mapa de tiro", "fbm-action");
  button.type = "button";
  button.setAttribute("aria-expanded", "false");
  const panel = view._element("div", "", "fbm-shot-panel");
  panel.hidden = true;
  const note = view._element("p", "", "fbm-player-caption");
  note.setAttribute("role", "status");
  panel.append(note);
  let loaded = false;
  button.addEventListener("click", async () => {
    timeline.hidden = true;
    history.setAttribute("aria-expanded", "false");
    panel.hidden = !panel.hidden;
    button.setAttribute("aria-expanded", String(!panel.hidden));
    if (panel.hidden || loaded || button.disabled) return;
    button.disabled = true;
    note.textContent = "Consultando tiros…";
    try {
      const {entries} = await view._hass.callWS({type: "fbm/client/entries"});
      if (entries?.length !== 1) throw Error("Entrada FBM no disponible");
      const result = await view._hass.callWS({
        type: "fbm/match/shot_map", entry_id: entries[0], partido: match.id
      });
      const shots = result?.tiros;
      if (!Array.isArray(shots)) throw Error("Mapa no válido");
      if (!shots.length) {
        note.textContent = result.tiros_descartados
          ? "FBM devolvió tiros, pero sus datos no se pudieron interpretar."
          : "FBM no ha publicado tiros para este partido.";
        renderFBMShotSummary(view, panel, match, result.aciertos_equipos);
        loaded = true;
        return;
      }
      const period = view._element("select");
      const filters = view._element("div", "", "fbm-shot-filters");
      const addOption = (select, value, label) => {
        const option = view._element("option", label);
        option.value = value;
        select.append(option);
      };
      period.setAttribute("aria-label", "Periodo");
      addOption(period, "", "Todos los periodos");
      for (const value of [...new Set(shots.map(shot => shot.periodo))].sort((a, b) => a - b)) {
        addOption(period, String(value), "Periodo " + value);
      }
      const playerKey = shot => (shot.local ? "local:" : "visitante:") + (shot.dorsal || "");
      const choices = new Map();
      const players = view._element("details", "", "fbm-shot-players");
      players.append(view._element("summary", "Filtrar jugadores"));
      filters.append(period);
      const court = view._element("div", "", "fbm-shot-court");
      court.setAttribute("aria-hidden", "true");
      const lines = view._element("div", "", "fbm-shot-lines");
      const endLines = '<path d="M1 129H133V251H1 M133 145A45 45 0 0 1 133 235 M1 45H55A145 145 0 0 1 55 335H1 M31 165V215"/><circle cx="43" cy="190" r="10"/>';
      lines.innerHTML = '<svg viewBox="0 0 640 380" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="1" width="638" height="378"/><path d="M320 1V379"/><circle cx="320" cy="190" r="45"/><g>' + endLines + '</g><g transform="translate(640 0) scale(-1 1)">' + endLines + '</g></svg>';
      const legend = view._element("p", "● Acierto · × Fallo · Azul: local · Naranja: visitante", "fbm-player-caption");
      const redraw = () => {
        court.replaceChildren(lines);
        const visible = shots.filter(shot => (!period.value || String(shot.periodo) === period.value) &&
          choices.get(playerKey(shot))?.checked !== false);
        for (const shot of visible) {
          const marker = view._element("span", shot.metido ? "●" : "×",
            "fbm-shot-mark " + (shot.local ? "fbm-shot-local" : "fbm-shot-away"));
          marker.style.left = shot.x + "%";
          marker.style.top = shot.y + "%";
          court.append(marker);
        }
        note.textContent = visible.filter(shot => shot.metido).length + " aciertos de " + visible.length +
          " tiros" + (result.tiros_descartados ? " · " + result.tiros_descartados + " sin datos válidos" : "");
      };
      period.addEventListener("change", redraw);
      for (const local of [true, false]) {
        const team = new Map();
        for (const shot of shots.filter(shot => shot.local === local)) {
          const key = playerKey(shot);
          if (!team.has(key) || shot.nombre) team.set(key, shot);
        }
        if (!team.size) continue;
        const group = view._element("fieldset");
        group.append(view._element("legend", local ? match.local : match.visitante));
        const toggle = view._element("button", "Quitar selección", "fbm-action");
        toggle.type = "button";
        group.append(toggle);
        const refreshToggle = () => {
          toggle.textContent = [...team.keys()].some(key => choices.get(key).checked)
            ? "Quitar selección" : "Seleccionar todos";
        };
        for (const [key, shot] of [...team].sort(([, a], [, b]) =>
          (a.dorsal || "").localeCompare(b.dorsal || "", "es", {numeric: true}))) {
          const label = view._element("label");
          const input = view._element("input");
          input.type = "checkbox";
          input.checked = true;
          input.addEventListener("change", () => { refreshToggle(); redraw(); });
          choices.set(key, input);
          const dorsal = shot.dorsal ? "#" + shot.dorsal : "Sin dorsal";
          label.append(input, view._element("span", shot.nombre || dorsal));
          group.append(label);
        }
        toggle.addEventListener("click", () => {
          const selectAll = ![...team.keys()].some(key => choices.get(key).checked);
          for (const key of team.keys()) choices.get(key).checked = selectAll;
          refreshToggle();
          redraw();
        });
        players.append(group);
      }
      filters.append(players);
      panel.append(filters, court, legend);
      renderFBMShotSummary(view, panel, match, result.aciertos_equipos);
      redraw();
      loaded = true;
    } catch (_) {
      note.textContent = "No se pudo consultar el mapa de tiro de FBM.";
    } finally {
      button.disabled = false;
    }
  });
  const actions = view._element("div", "", "fbm-match-actions");
  const history = view._element("button", "Jugada a jugada", "fbm-action");
  history.type = "button";
  history.setAttribute("aria-expanded", "false");
  const timeline = view._element("div", "", "fbm-timeline");
  timeline.hidden = true;
  let ready = false;
  history.addEventListener("click", async () => {
    panel.hidden = true;
    button.setAttribute("aria-expanded", "false");
    timeline.hidden = !timeline.hidden;
    history.setAttribute("aria-expanded", String(!timeline.hidden));
    if (timeline.hidden || ready || history.disabled) return;
    history.disabled = true;
    const status = view._element("p", "Consultando jugadas…", "fbm-player-caption");
    status.setAttribute("role", "status");
    timeline.replaceChildren(status);
    try {
      const {entries} = await view._hass.callWS({type: "fbm/client/entries"});
      if (entries?.length !== 1) throw Error("Entrada FBM no disponible");
      const {events} = await view._hass.callWS({
        type: "fbm/match/timeline", entry_id: entries[0], partido: match.id
      });
      if (!Array.isArray(events)) throw Error("Historial inválido");
      if (events.length) renderFBMTimeline(view, timeline, match, events);
      else status.textContent = "La FBM no ha publicado jugadas para este partido.";
      ready = true;
    } catch {
      status.textContent = "No se pudieron cargar las jugadas. Cierra y vuelve a abrir para reintentar.";
    } finally {
      history.disabled = false;
    }
  });
  actions.append(button, history);
  container.append(actions, panel, timeline);
}

function renderFBMTimeline(view, timeline, match, events) {
  const labels = {
    "CAMBIO-JUGADOR-ENTRA": "Entra", "CAMBIO-JUGADOR-SALE": "Sale",
    "CANASTA-1P": "Tiro libre +1", "CANASTA-2P": "Canasta +2", "CANASTA-3P": "Triple +3",
    "FALTA-COMETIDA": "Falta cometida", "FALTA-RECIBIDA": "Falta recibida",
    "TIRO1-FALLADO": "Tiro libre fallado", "TIRO2-FALLADO": "Tiro de dos fallado",
    "TIRO3-FALLADO": "Triple fallado", "1-TIRO-LIBRE": "Un tiro libre",
    "2-TIROS-LIBRES": "Dos tiros libres", "3-TIROS-LIBRES": "Tres tiros libres",
    "TIEMPO-MUERTO-SOLICITADO": "Tiempo muerto solicitado", "TIEMPO-MUERTO-CANCELADO": "Tiempo muerto cancelado",
    "INICIO-PERIODO": "Inicio del periodo", "FINAL-PERIODO": "Fin del periodo",
    "INICIO-PARTIDO": "Inicio del partido", "FINAL-PARTIDO": "Fin del partido"
  };
  const filter = view._element("select");
  filter.setAttribute("aria-label", "Periodo del partido");
  const list = view._element("div", "", "fbm-events");
  list.tabIndex = 0;
  const periods = [...new Set(events.map(event => event.period))].sort((a, b) => a - b);
  for (const period of periods) {
    const option = view._element("option", "Periodo " + period);
    option.value = String(period);
    filter.append(option);
  }
  const all = view._element("option", "Partido completo");
  all.value = "all";
  filter.append(all);
  filter.value = String(periods[0]);
  const teamFilter = view._element("select");
  teamFilter.setAttribute("aria-label", "Equipo del filtro");
  for (const [value, label] of [["all", "Todos los equipos"],
      ["local", match.local || "Local"], ["visitante", match.visitante || "Visitante"]]) {
    const option = view._element("option", label);
    option.value = value;
    teamFilter.append(option);
  }
  const playerFilter = view._element("select");
  playerFilter.setAttribute("aria-label", "Jugador del filtro");
  const rebuildPlayers = () => {
    const current = playerFilter.value || "all";
    playerFilter.replaceChildren();
    const allPlayers = view._element("option", "Todos los jugadores");
    allPlayers.value = "all";
    playerFilter.append(allPlayers);
    const seen = new Map();
    for (const event of events) {
      if (!event.side || !event.number) continue;
      if (teamFilter.value !== "all" && event.side !== teamFilter.value) continue;
      const key = event.side + ":" + event.number;
      if (!seen.has(key)) seen.set(key, "#" + event.number +
        (event.name ? " " + event.name : "") + " · " +
        (event.side === "local" ? match.local : match.visitante));
    }
    for (const [key, label] of [...seen.entries()].sort((a, b) =>
        a[1].localeCompare(b[1], "es", {numeric: true}))) {
      const option = view._element("option", label);
      option.value = key;
      playerFilter.append(option);
    }
    playerFilter.value = [...seen.keys()].includes(current) ? current : "all";
  };
  teamFilter.value = "all";
  rebuildPlayers();
  const summary = view._element("p", "", "fbm-player-caption");
  const final = events[events.length - 1].score;
  const verified = final && final[0] === match.marcador.local && final[1] === match.marcador.visitante;
  const clockLabel = value => value?.replace(/^00:(?=\d\d:)/, "").replace(/[.,]0+$/, "") || "—";
  const closingIndex = events.findIndex(e => e.score && Math.abs(e.score[0] - e.score[1]) >= 50);
  const closing = events[closingIndex];
  const stopped = verified && closing && periods.includes(6) &&
    events.slice(closingIndex + 1).some(e => e.period > closing.period || e.clock !== closing.clock) &&
    closing.score[0] === final[0] && closing.score[1] === final[1];
  const notice = () => view._element("p", "Marcador cerrado · " + final.join("–") +
    " · Periodo " + closing.period + " · " + clockLabel(closing.clock) +
    " · " + Math.abs(final[0] - final[1]) + " de diferencia", "fbm-closed");
  // Count across the whole game before filtering by period.
  const fouls = new Map();
  const foulNumber = new Map();
  for (const event of events) {
    if (event.action !== "FALTA-COMETIDA" || !event.side || !/^\d+$/.test(event.number)) continue;
    const player = event.side + ":" + event.number;
    const count = (fouls.get(player) || 0) + 1;
    fouls.set(player, count);
    foulNumber.set(event, count);
  }
  const draw = () => {
    list.replaceChildren();
    const selected = events.filter(e =>
      (filter.value === "all" || e.period === Number(filter.value)) &&
      (teamFilter.value === "all" || e.side === teamFilter.value) &&
      (playerFilter.value === "all" ||
        e.side + ":" + e.number === playerFilter.value));
    summary.textContent = selected.length + " acciones" + (verified ? "" : " · Marcador parcial sin verificar");
    if (stopped && Number(filter.value) > closing.period) list.append(notice());
    let period;
    for (const event of selected) {
      if (filter.value === "all" && period !== event.period) {
        period = event.period;
        list.append(view._element("h4", "Periodo " + period));
      }
      const row = view._element("div", "", "fbm-event");
      if (event.side) row.setAttribute("data-side", event.side);
      const label = labels[event.action] || event.action.replaceAll("-", " ");
      const count = foulNumber.get(event);
      const action = view._element("div", count ? label + " (" + count + ")" : label);
      const team = event.side === "local" ? match.local : event.side === "visitante" ? match.visitante : "";
      const player = [event.number && "#" + event.number, event.name].filter(Boolean).join(" ");
      const detail = [team, player].filter(Boolean).join(" · ");
      if (detail) action.append(view._element("small", detail));
      const clock = clockLabel(event.clock);
      const score = view._element("strong");
      if (verified && event.score) {
        const scorer = /^CANASTA-[123]P$/.test(event.action) ? event.side : null;
        score.append(
          view._element("span", String(event.score[0]), scorer === "local" ? "fbm-score-up" : ""),
          view._element("span", "–"),
          view._element("span", String(event.score[1]), scorer === "visitante" ? "fbm-score-up" : "")
        );
      }
      row.append(view._element("span", clock), action, score);
      list.append(row);
      if (stopped && event === closing) list.append(notice());
    }
    list.scrollTop = 0;
  };
  filter.addEventListener("change", draw);
  teamFilter.addEventListener("change", () => { rebuildPlayers(); draw(); });
  playerFilter.addEventListener("change", draw);
  const filters = view._element("div", "", "fbm-shot-filters");
  filters.append(filter, teamFilter, playerFilter);
  timeline.replaceChildren(filters, summary, list);
  draw();
}

function renderFBMFixtures(view, card, matches, resolveTeam, crests, {agenda = false, recent = false} = {}) {
  const games = view._element("div", "", "fbm-fixture-list");
  const sorted = [...matches].sort((a, b) => recent
    ? fbmFixtureDateKey(b.fecha).localeCompare(fbmFixtureDateKey(a.fecha)) ||
      String(b.hora || "").localeCompare(String(a.hora || ""))
    : (a.jornada ?? 999) - (b.jornada ?? 999) ||
    fbmFixtureDateKey(a.fecha).localeCompare(fbmFixtureDateKey(b.fecha)) ||
    String(a.hora || "").localeCompare(String(b.hora || "")));
  for (const match of sorted) {
    const box = view._element("article", "", "fbm-fixture");
    const top = view._element("div", "", "fbm-match-header");
    if (!agenda && (!recent || Number.isInteger(match.jornada))) {
      top.append(view._element("strong", Number.isInteger(match.jornada) ? "Jornada " + match.jornada : "Jornada sin indicar"));
    }
    if (!agenda) {
      const timing = [match.fecha, match.hora].filter(Boolean).join(" · ") || "Fecha pendiente";
      top.append(view._element("span", timing, "fbm-player-caption"));
      box.append(top);
    }
    const teams = view._element("div", "", "fbm-fixture-teams");
    const teamLabel = (name, image, side) => {
      const team = resolveTeam?.(name);
      const box = view._element(team?.id ? "button" : "div", "", "fbm-fixture-side fbm-fixture-" + side);
      if (team?.id) {
        box.type = "button";
        box.addEventListener("click", () => view._openTeam(team));
      }
      image ||= (crests && Object.hasOwn(crests, name) ? crests[name] : null) || crests?.[fbmCrestKey(name)] || team?.escudo;
      if (typeof image === "string" && (/^data:image\/(png|jpeg|webp);base64,/.test(image) || view._officialLogoUrl(image))) {
        const img = document.createElement("img"); img.src = image;
        img.className = "fbm-fixture-logo"; img.alt = "Escudo de " + name;
        img.loading = "lazy"; img.addEventListener("error", () => img.remove(), { once: true });
        box.append(img);
      }
      box.append(view._element("span", name));
      return box;
    };
    teams.append(teamLabel(match.local || "Local sin indicar", match.img_local || view._apkCrestUrl(match.escudo_local), "local"));
    const score = match.marcador &&
      Number.isInteger(match.marcador.local) && Number.isInteger(match.marcador.visitante)
      ? match.marcador.local + " – " + match.marcador.visitante : "vs";
    teams.append(view._element("strong", score, "fbm-fixture-score"));
    teams.append(teamLabel(match.visitante || "Visitante sin indicar", match.img_visitante || view._apkCrestUrl(match.escudo_visitante), "away"));
    box.append(teams);
    const time = agenda ? match.hora || (match.played ? "" : "Hora por confirmar") : "";
    const venue = typeof match.campo === "string" ? match.campo.trim() : "";
    const address = typeof match.direccion === "string" ? match.direccion.trim() : "";
    const location = venue || address;
    if (time || location) {
      const details = view._element("p", time, "fbm-player-caption");
      if (location) {
        const query = [venue, address && address !== venue ? address : ""].filter(Boolean).join(", ");
        const maps = new URL("https://www.google.com/maps/search/?api=1");
        maps.searchParams.set("query", query);
        const link = view._element("a", location, "fbm-venue-link");
        link.href = maps.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", "Ver en Google Maps: " + location);
        if (time) details.append(" · ");
        details.append(link);
      }
      box.append(details);
    }
    if (score !== "vs" && typeof match.id === "string" && match.id && view._hass?.callWS) {
      renderFBMShotMap(view, box, match);
    }
    games.append(box);
  }
  card.append(games);
}


function fbmTeamForm(matches, teamName) {
  if (!Array.isArray(matches) || typeof teamName !== "string" || !teamName.trim()) return null;
  const name = teamName.trim().toLowerCase();
  const games = [];
  for (const match of matches) {
    if (!match || !match.marcador ||
        !Number.isInteger(match.marcador.local) ||
        !Number.isInteger(match.marcador.visitante)) continue;
    const home = typeof match.local === "string" && match.local.trim().toLowerCase() === name;
    const away = typeof match.visitante === "string" && match.visitante.trim().toLowerCase() === name;
    if (!home && !away) continue;
    const pf = home ? match.marcador.local : match.marcador.visitante;
    const pc = home ? match.marcador.visitante : match.marcador.local;
    games.push({ match, home, rival: home ? match.visitante : match.local, pf, pc,
      result: pf > pc ? "V" : pf < pc ? "D" : "E" });
  }
  if (!games.length) return null;
  games.sort((a, b) => (a.match.jornada ?? 999) - (b.match.jornada ?? 999) ||
    fbmFixtureDateKey(a.match.fecha).localeCompare(fbmFixtureDateKey(b.match.fecha)) ||
    String(a.match.hora || "").localeCompare(String(b.match.hora || "")));
  const mean = key => games.reduce((sum, game) => sum + game[key], 0) / games.length;
  let streak = 0;
  const lastResult = games.at(-1).result;
  for (let i = games.length - 1; i >= 0 && games[i].result === lastResult; i--) streak++;
  const record = list => list.filter(game => game.result === "V").length + "-" +
    list.filter(game => game.result === "D").length +
    (list.some(game => game.result === "E")
      ? "-" + list.filter(game => game.result === "E").length : "");
  return { games, last5: games.slice(-5), streak: streak + lastResult,
    pf: mean("pf"), pc: mean("pc"), diff: mean("pf") - mean("pc"),
    home: record(games.filter(game => game.home)),
    away: record(games.filter(game => !game.home)) };
}

function fbmFormNumber(value) {
  return value.toFixed(1).replace(".", ",");
}

function renderFBMTeamForm(view, card, matches, teamName) {
  const form = fbmTeamForm(matches, teamName);
  if (!form) return;
  view._fbmFormByTeam ||= {};
  const state = view._fbmFormByTeam[teamName.trim().toLowerCase()] ||= { open: true, selected: null };
  const section = view._element("section", "", "fbm-form");
  const header = view._element("div", "", "fbm-form-header");
  const toggle = view._element("button", "", "fbm-form-toggle");
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", String(state.open));
  toggle.setAttribute("aria-label", "Forma del equipo");
  toggle.append(view._element("span", "▾", "fbm-form-chevron"),
    view._element("span", "Forma del equipo"));
  const pills = view._element("div", "", "fbm-form-pills");
  pills.append(view._element("span", "Últimos " + form.last5.length, "fbm-player-caption"));
  for (const game of form.last5) {
    const pill = view._element("span", game.result,
      "fbm-form-pill fbm-form-pill-" + game.result.toLowerCase());
    pill.title = [game.match.fecha, game.rival, game.pf + "–" + game.pc].filter(Boolean).join(" · ");
    pills.append(pill);
  }
  header.append(toggle, pills);
  const body = view._element("div", "", "fbm-form-body");
  body.hidden = !state.open;
  toggle.addEventListener("click", () => {
    state.open = !state.open;
    body.hidden = !state.open;
    toggle.setAttribute("aria-expanded", String(state.open));
  });
  const stats = view._element("div", "", "fbm-form-stats");
  for (const [label, value, cls] of [["Racha", form.streak, ""],
      ["Puntos a favor", fbmFormNumber(form.pf), "fbm-form-pf"],
      ["En contra", fbmFormNumber(form.pc), "fbm-form-pc"],
      ["Diferencia", (form.diff > 0 ? "+" : "") + fbmFormNumber(form.diff), "fbm-form-diff"]]) {
    const tile = view._element("div", "", "fbm-stat");
    tile.append(view._element("strong", value, "fbm-stat-value " + cls),
      view._element("span", label, "fbm-stat-label"));
    stats.append(tile);
  }
  body.append(stats);
  const legend = view._element("div", "", "fbm-form-legend");
  for (const [label, color] of [["A favor", "#268bdf"], ["En contra", "#d9534f"]]) {
    const item = view._element("span");
    const swatch = view._element("i"); swatch.setAttribute("style", "background:" + color);
    item.append(swatch, label);
    legend.append(item);
  }
  legend.append(view._element("span", "por partido"));
  body.append(legend);
  const scroll = view._element("div", "", "fbm-form-scroll");
  const bars = view._element("div", "", "fbm-form-bars");
  const caption = view._element("p", "", "fbm-form-caption");
  caption.setAttribute("aria-live", "polite");
  const maximum = form.games.reduce((max, game) => Math.max(max, game.pf, game.pc), 1);
  let selectedButton;
  const selectors = [];
  form.games.forEach((game, index) => {
    const key = [game.match.jornada, game.match.fecha, game.rival].join("|");
    const label = [Number.isInteger(game.match.jornada) ? "Jornada " + game.match.jornada : null,
      game.match.fecha, game.rival, game.pf + "–" + game.pc].filter(Boolean).join(" · ");
    const button = view._element("button", "", "fbm-form-game");
    button.type = "button";
    button.title = label;
    button.setAttribute("aria-label", label);
    button.setAttribute("aria-pressed", "false");
    const track = view._element("span", "", "fbm-form-track");
    for (const [value, cls] of [[game.pf, "fbm-form-bar-pf"], [game.pc, "fbm-form-bar-pc"]]) {
      const bar = view._element("i", "", "fbm-form-bar " + cls);
      bar.setAttribute("style", "height:" + Math.max(2, value / maximum * 100) + "%");
      track.append(bar);
    }
    button.append(track, view._element("span",
      Number.isInteger(game.match.jornada) ? "J" + game.match.jornada : String(index + 1)));
    const select = () => {
      selectedButton?.setAttribute("aria-pressed", "false");
      selectedButton = button;
      button.setAttribute("aria-pressed", "true");
      caption.textContent = label;
      state.selected = key;
    };
    button.addEventListener("click", select);
    selectors.push(select);
    bars.append(button);
    if (state.selected === key || (state.selected === null && index === form.games.length - 1)) select();
  });
  if (!selectedButton && selectors.length) selectors.at(-1)();
  scroll.append(bars);
  body.append(scroll, caption);
  const splits = view._element("div", "", "fbm-form-splits");
  for (const [label, value] of [["Como local", form.home], ["Como visitante", form.away]]) {
    const split = view._element("div", "", "fbm-form-split");
    split.append(view._element("span", label), view._element("strong", value));
    splits.append(split);
  }
  body.append(splits);
  section.append(header, body);
  card.append(section);
}

const FBM_PLAYER_METRICS = [
  ["puntos", "Puntos"], ["asistencias", "Asist."], ["faltas_cometidas", "Faltas"],
  ["faltas_recibidas", "F. recib."], ["rebotes", "Rebotes"],
  ["rebotes_defensivos", "Reb. def."], ["rebotes_ofensivos", "Reb. of."],
  ["recuperaciones", "Recup."], ["perdidas", "Pérdidas"],
  ["valoracion", "Valoración"]
];
function renderFBMPlayerPoints(view, details, games) {
  const available = FBM_PLAYER_METRICS.filter(([key]) =>
    games.some(game => Number.isFinite(game[key])));
  if (!available.length) return;
  const chart = view._element("section", "", "fbm-points-chart");
  const heading = view._element("h4", "", "fbm-subheading");
  const select = view._element("select");
  select.setAttribute("aria-label", "Métrica del gráfico");
  for (const [key, label] of available) {
    const option = view._element("option", label);
    option.value = key;
    select.append(option);
  }
  select.value = available.some(([key]) => key === "puntos")
    ? "puntos" : available[0][0];
  const scroll = view._element("div", "", "fbm-points-scroll");
  const caption = view._element("p", "", "fbm-points-caption");
  caption.setAttribute("aria-live", "polite");
  const format = value => String(value).replace(".", ",");
  const draw = () => {
    const [key, label] = available.find(([k]) => k === select.value) || available[0];
    heading.textContent = label + " por partido";
    const played = games.filter(game => Number.isFinite(game[key]));
    const bars = view._element("div", "", "fbm-points-bars");
    const maximum = played.reduce((max, game) => Math.max(max, Math.abs(game[key])), 1);
    let selected;
    played.forEach((game, index) => {
      const value = game[key];
      const text = [game.fecha, game.rival, format(value) + " " + label.toLowerCase()]
        .filter(Boolean).join(" · ");
      const button = view._element("button", "", "fbm-points-game");
      button.type = "button";
      button.title = text;
      button.setAttribute("aria-label", "Partido " + (index + 1) + " · " + text);
      button.setAttribute("aria-pressed", "false");
      const track = view._element("span", "", "fbm-points-track");
      const bar = view._element("span", "", "fbm-points-bar");
      bar.setAttribute("style", "--fbm-points-height:" +
        (Math.abs(value) / maximum * 80) + "%" +
        (value < 0 ? ";background:#d9534f" : ""));
      bar.append(view._element("span", format(value), "fbm-points-value"));
      track.append(bar);
      button.append(track, view._element("span", String(index + 1)));
      const choose = () => {
        selected?.setAttribute("aria-pressed", "false");
        selected = button;
        button.setAttribute("aria-pressed", "true");
        caption.textContent = text;
      };
      button.addEventListener("click", choose);
      bars.append(button);
      if (index === 0) choose();
    });
    if (scroll.replaceChildren) scroll.replaceChildren(bars);
    else { scroll.children.length = 0; scroll.append(bars); }
  };
  select.addEventListener("change", draw);
  chart.append(heading, select, scroll, caption);
  details.append(chart);
  draw();
}

function renderFBMRoster(view, card, roster, pinned, state, toggleDetail, loadStats, {showCount = true} = {}) {
  if (showCount) card.append(view._element("div", roster.length + " jugadores · Datos oficiales FBM", "fbm-section-subtitle"));
  const collection = view._element("div", "", "fbm-roster");
  const numeric = value => typeof value === "number" && Number.isFinite(value);
  const format = value => String(value);
  const chip = (label, value, emphasize = false) => {
    const el = view._element("div", "", emphasize ? "fbm-stat fbm-stat-primary" : "fbm-stat");
    el.append(view._element("span", label, "fbm-stat-label"));
    el.append(view._element("strong", format(value), "fbm-stat-value"));
    return el;
  };
  const matchColumns = [
    ["puntos", "Puntos"], ["asistencias", "Asist."],
    ["faltas_cometidas", "Faltas"], ["faltas_recibidas", "F. recib."],
    ["rebotes", "Rebotes"], ["rebotes_defensivos", "Reb. def."],
    ["rebotes_ofensivos", "Reb. of."], ["recuperaciones", "Recup."],
    ["perdidas", "Pérdidas"], ["valoracion", "Valoración"]
  ];
  for (const player of roster) {
    if (!player || typeof player.id !== "string" || typeof player.nombre !== "string") continue;
    const opened = state.playerDetailTeamId === pinned?.id &&
      state.playerDetailPlayerId === player.id ? state.playerDetail : null;
    const item = view._element("section", "", opened ? "fbm-player fbm-player-open" : "fbm-player");
    const header = view._element("div", "", "fbm-player-header");
    const person = view._element("div", "", "fbm-player-identity");
    const personRow = view._element("div", "", "fbm-player-person");
    const photo = player.foto || (opened && opened.foto) || "";
    if (typeof photo === "string" && (/^data:image\/(png|jpeg|webp);base64,/.test(photo) || /^https:\/\/appaficionfbm\.gesdeportiva\.es\/imagenes\.ashx\?tipo=jugador&id=[0-9a-fA-F]{16,4096}$/.test(photo))) {
      const img = document.createElement("img");
      img.className = "fbm-player-photo"; img.src = photo;
      img.alt = "Fotografía de " + player.nombre; img.loading = "lazy";
      img.addEventListener("error", () => img.remove(), { once: true });
      personRow.append(img);
    }
    personRow.append(view._element("strong", player.nombre, "fbm-player-name"));
    person.append(personRow);
    person.append(view._element("span", "Temporada " + (player.temporada || pinned.temporada || "FBM"), "fbm-player-caption"));
    const detailButton = view._element("button", opened ? "Cerrar ficha" : "Ver ficha", "fbm-action");
    detailButton.type = "button";
    detailButton.disabled = state.busy;
    detailButton.setAttribute("aria-expanded", String(!!opened));
    detailButton.addEventListener("click", () => toggleDetail(player.id));
    header.append(person, detailButton);
    item.append(header);
    const stats = state.playerStatsTeamId === pinned?.id &&
      state.playerStatsEntryId === state.entry &&
      state.playerStatsPlayerId === player.id ? state.playerStats : null;
    const games = (Array.isArray(stats?.partidos) ? stats.partidos : stats?.partidos?.partidos || [])
      .filter(game => game && matchColumns.some(([key]) => numeric(game[key])));
    const matchValues = key => games.map(game => game[key]).filter(numeric);
    const mean = values => values.length
      ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length * 10) / 10
      : undefined;
    const points = matchValues("puntos");
    const fouls = matchValues("faltas_cometidas");
    const ratings = matchValues("valoracion");
    const totalPoints = points.length && points.length === player.partidos_jugados
      ? points.reduce((sum, value) => sum + value, 0) : undefined;
    const overview = view._element("div", "", "fbm-stat-grid");
    const summary = [
      ["Partidos", player.partidos_jugados],
      ["Puntos totales", player.puntos_totales ?? totalPoints],
      ["Min/partido", player.minutos_por_partido],
      ["Faltas/partido", player.faltas_por_partido ?? mean(fouls), false,
        player.faltas_por_partido != null ? player.partidos_con_faltas : fouls.length],
      ["Puntos/partido", player.puntos_por_partido ?? player.media_puntos, true, player.partidos_con_puntos],
      ["Valoración", player.valoracion_por_partido ?? mean(ratings), false,
        player.valoracion_por_partido != null ? player.partidos_con_valoracion : ratings.length]
    ];
    for (const [label, value, emphasize, samples] of summary) {
      if (!numeric(value)) continue;
      const field = chip(label, value, emphasize);
      if (numeric(samples)) field.title = "Media de " + samples + " partidos con datos";
      overview.append(field);
    }
    if (overview.children.length) item.append(overview);
    if (opened) {
      const details = view._element("div", "", "fbm-player-detail");
      const statsButton = view._element("button", "Consultar estadísticas por partido", "fbm-action fbm-action-primary");
      statsButton.type = "button";
      statsButton.disabled = state.busy;
      statsButton.addEventListener("click", () => loadStats(player.id));
      if (!stats && !state.busy) details.append(statsButton);
      if (stats) {
        const matches = view._element("section", "", "fbm-player-matches");
        if (games.length) matches.append(view._element("h4", "Partidos con estadísticas (" + games.length + ")", "fbm-subheading"));
        for (const game of games) {
          const match = view._element("article", "", "fbm-match");
          const matchHeader = view._element("div", "", "fbm-match-header");
          matchHeader.append(view._element("strong", game.rival || "Rival sin indicar"));
          matchHeader.append(view._element("span", game.fecha || "Fecha pendiente", "fbm-player-caption"));
          match.append(matchHeader);
          const matchGrid = view._element("div", "", "fbm-stat-grid fbm-match-grid");
          for (const [key, label] of matchColumns) {
            if (numeric(game[key])) matchGrid.append(chip(label, game[key], key === "puntos"));
          }
          match.append(matchGrid);
          matches.append(match);
        }
        if (games.length) details.append(matches);
        renderFBMPlayerPoints(view, details, games);
      }
      if (details.children.length) item.append(details);
    }
    collection.append(item);
  }
  card.append(collection);
}

/* FBM Card DEV — presentación de datos; fuente oficial pendiente de validar. */
const fbmLoadedRosters = new WeakMap();

function fbmRosterScope(entry) {
  return JSON.stringify([window.location?.pathname.split("/")[1], entry]);
}

function fbmNameTokens(value) {
  return value.normalize("NFD").replace(/\p{M}/gu, "")
    .toLocaleLowerCase("es").split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

function fbmMatchesName(name, terms) {
  const words = fbmNameTokens(name);
  return terms.length > 0 && terms.every(term => words.some(word => word.startsWith(term)));
}

function fbmExperimentalPreferenceKey(hass, config, entryId) {
  const user = hass?.user?.id;
  if (typeof user !== "string" || !user || typeof entryId !== "string" || !entryId) return null;
  const cardId = config?.id_tarjeta;
  if (config?.tipo_tarjeta === "equipo" && (typeof cardId !== "string" || !cardId.trim())) return null;
  const key = [user, String(cardId || "predeterminada"), entryId];
  if (config?.tipo_tarjeta === "equipo" && config.equipo_fijo?.id)
    key.push(config.equipo_fijo.id);
  return "fbm-card:experimental-equipo:v1:" + JSON.stringify(key);
}

function fbmExperimentalTeamIsValid(team) {
  return !!team && ["id", "nombre", "club", "categoria", "temporada"].every(key =>
    typeof team[key] === "string" && team[key].trim() && team[key].length <= 512);
}

function fbmRestoreExperimentalTeam(hass, config, entryId) {
  const configured = config?.tipo_tarjeta === "equipo" ? config?.equipo_fijo : null;
  const fallback = fbmExperimentalTeamIsValid(configured) ? configured : null;
  const key = fbmExperimentalPreferenceKey(hass, config, entryId);
  if (!key) return fallback;
  try {
    const team = JSON.parse(window.localStorage?.getItem(key) || "null");
    if (!fbmExperimentalTeamIsValid(team)) return fallback;
    const result = { id: team.id, nombre: team.nombre, club: team.club, categoria: team.categoria, temporada: team.temporada };
    if (typeof team.escudo === "string" && team.escudo.length <= 1024) result.escudo = team.escudo;
    return result;
  } catch (_) { return fallback; }
}

class FBMCard extends HTMLElement {
  static getConfigElement() { return document.createElement("fbm-card-editor"); }

  setConfig(config) {
    if (!config || typeof config !== "object") throw new Error("Configuración inválida");
    const priorTeam = this._config?.equipo_fijo?.id;
    const newTeam = config.equipo_fijo?.id;
    const changed = !!this._config && (this._config.modo_experimental !== config.modo_experimental ||
      this._config.id_tarjeta !== config.id_tarjeta || this._config.tipo_tarjeta !== config.tipo_tarjeta || priorTeam !== newTeam ||
      this._config.jugador_fijo?.id !== config.jugador_fijo?.id);
    if (changed) { this._experimental = null; this._fixedInit = false; this._searchInit = false; }
    if (config.tipo_tarjeta && !["busqueda", "equipo", "jugador", "competicion", "proximos"].includes(config.tipo_tarjeta)) throw new Error("Tipo de tarjeta inválido");
    if (config.tipo_tarjeta === "equipo" && !config.equipo_fijo && !config.id_tarjeta) {
      throw new Error("Cada tarjeta de equipo necesita un id_tarjeta distinto para guardar su elección.");
    }
    this._config = { ...config };
    if (config.tipo_tarjeta === "proximos") {
      // Existing "Próximos partidos" mode, improved: next match of
      // every followed team instead of one competition agenda.
      // group_index from older configs is accepted and ignored.
      this._competitionView = null;
      this._nextMatchesView ||= document.createElement("fbm-next-matches-card");
      this._nextMatchesView.setConfig({
        title: config.title || "Próximos partidos",
        entity: config.entity || "sensor.competiciones",
        idioma: config.idioma
      });
      if (this._hass) this._nextMatchesView.hass = this._hass;
      if (!this.shadowRoot) this.attachShadow({mode: "open"});
      this.shadowRoot.replaceChildren(this._nextMatchesView);
      return;
    }
    this._nextMatchesView = null;
    if (config.tipo_tarjeta === "competicion") {
      this._competitionView ||= document.createElement("fbm-competition-card");
      this._competitionView.setConfig({...config, initial_tab: "ranking"});
      if (this._hass) this._competitionView.hass = this._hass;
      if (!this.shadowRoot) this.attachShadow({mode: "open"});
      this.shadowRoot.replaceChildren(this._competitionView);
      return;
    }
    this._competitionView = null;
    this._render();
    if (this._hass && config.modo_experimental === true) {
      if (config.tipo_tarjeta === "jugador") {
        Promise.resolve().then(() => this._loadFollowedPlayer());
      } else if (config.tipo_tarjeta === "equipo" && (!this._fixedInit || changed))
        Promise.resolve().then(() => this._initializeFixed());
      else if (config.tipo_tarjeta !== "equipo" && (!this._searchInit || changed))
        Promise.resolve().then(() => this._initializeSearch());
    }
  }
  set hass(hass) {
    const hadHass = !!this._hass;
    const userChanged = hadHass && this._hass.user?.id !== hass?.user?.id;
    const previousLanguage = hadHass
      ? fbmLanguage(this._config, this._hass) : null;
    if (userChanged) this._experimental = null;
    this._hass = hass;
    if (this._competitionView) {
      this._competitionView.hass = hass;
      return;
    }
    if (this._nextMatchesView) {
      this._nextMatchesView.hass = hass;
      return;
    }
    if (this._config?.modo_experimental === true && (!hadHass || userChanged)) {
      if (this._config.tipo_tarjeta === "jugador") {
        Promise.resolve().then(() => this._loadFollowedPlayer());
      } else if (this._config.tipo_tarjeta === "equipo") {
        this._fixedInit = false;
        Promise.resolve().then(() => this._initializeFixed());
      } else {
        this._searchInit = false;
        Promise.resolve().then(() => this._initializeSearch());
      }
    }
    // HA asigna hass con frecuencia. No reconstruir inputs activos en modo experimental:
    // reemplazar el DOM en cada actualización elimina el foco y bloquea la escritura.
    const languageChanged = hadHass &&
      previousLanguage !== fbmLanguage(this._config, hass);
    if (this._config?.modo_experimental === true && hadHass && !userChanged &&
        !languageChanged) return;
    this._render();
  }
  connectedCallback() {
    if (this._fbmRefreshTimer || typeof setInterval !== "function") return;
    this._fbmRefreshTimer = setInterval(() => { void this._autoRefresh(); }, 60000);
  }
  disconnectedCallback() {
    if (this._fbmRefreshTimer) clearInterval(this._fbmRefreshTimer);
    this._fbmRefreshTimer = null;
  }
  async _autoRefresh() {
    if (this._config?.modo_experimental !== true || this._config?.tipo_tarjeta !== "equipo" ||
        !this._hass?.callWS || (typeof document !== "undefined" && document.visibilityState === "hidden"))
      return;
    const state = this._experimentalState();
    if (state.busy || !state.entry || !state.selected) return;
    const selected = this._restoreExperimentalTeam(state.entry);
    if (!selected || selected.id !== state.selected) return;
    if (state.archivedData) {
      // Re-read the local archive; never fan out remote FBM calls per card.
      if (!state.lastArchiveCheck || Date.now() - state.lastArchiveCheck >= 5 * 60 * 1000) {
        const previous = JSON.stringify([state.standings, state.schedule]);
        if (await this._loadArchivedFixed() &&
            previous !== JSON.stringify([state.standings, state.schedule])) this._render();
      }
      return;
    }
    if (state.status?.sesion_vigente !== true) return;
    const stale = timestamp => timestamp > 0 && Date.now() - timestamp >= 15 * 60 * 1000;
    if (state.tab === "partidos" && this._fixedMatchesAvailable(state, selected.id) &&
        stale(state.lastScheduleUpdate)) {
      await this._experimentalAction("refresh_schedule");
    } else if (state.tab === "jugadores" && Array.isArray(state.players) &&
               state.playersTeamId === selected.id && state.playersEntryId === state.entry &&
               stale(state.lastPlayersUpdate)) {
      await this._experimentalAction("refresh_players");
    } else if ((state.tab === "clasificacion" || !state.tab) &&
               Array.isArray(state.standings) && stale(state.lastStandingsUpdate)) {
      await this._experimentalAction("standings");
    }
  }
  getCardSize() { return 5; }
  static getStubConfig() {
    return {
      type: "custom:fbm-card", title: "FBM Card", equipos: [],
      modo_experimental: true, tipo_tarjeta: "busqueda"
    };
  }

  _teams() {
    if (Array.isArray(this._config?.equipos) && this._config.equipos.length) return this._config.equipos.filter(x => x && typeof x.nombre === "string" && typeof x.entidad_datos === "string");
    if (this._config?.entidad_datos) return [{ nombre: String(this._config.equipo || "Equipo"), entidad_datos: this._config.entidad_datos }];
    return this._config?.descubrir_entidades === true ? this._availableOfficialEntities() : [];
  }

  _storageKey() {
    const userId = this._hass?.user?.id;
    if (!userId) return null;
    return "fbm-card:seleccion:v1:" + userId + ":" + String(this._config?.id_tarjeta || "predeterminada");
  }

  _favoriteKey() {
    const userId = this._hass?.user?.id;
    if (!userId) return null;
    return "fbm-card:favoritos:v1:" + userId + ":" + String(this._config?.id_tarjeta || "predeterminada");
  }

  _favorites() {
    const key = this._favoriteKey();
    if (!key) return [];
    try {
      const data = JSON.parse(window.localStorage?.getItem(key) || "[]");
      return Array.isArray(data) ? data.filter(id => typeof id === "string") : [];
    } catch (_) { return []; }
  }

  _toggleFavorite(entityId) {
    if (!this._teams().some(team => team.entidad_datos === entityId)) return;
    const key = this._favoriteKey();
    if (!key) return;
    const favorites = this._favorites();
    const updated = favorites.includes(entityId) ? favorites.filter(id => id !== entityId) : [...favorites, entityId];
    try { window.localStorage?.setItem(key, JSON.stringify(updated)); } catch (_) { return; }
    this._render();
  }

  _selectedTeam() {
    const teams = this._teams();
    const key = this._storageKey();
    let saved = null;
    try { if (key) saved = window.localStorage?.getItem(key); } catch (_) { /* almacenamiento deshabilitado */ }
    return teams.find(t => t.entidad_datos === saved) || teams[0] || null;
  }

  _selectTeam(entityId) {
    const team = this._teams().find(t => t.entidad_datos === entityId);
    if (!team) return;
    const key = this._storageKey();
    try { if (key) window.localStorage?.setItem(key, entityId); } catch (_) { /* almacenamiento deshabilitado */ }
    this._render();
  }

  _availableOfficialEntities() {
    return Object.entries(this._hass?.states || {})
      .filter(([id, state]) => id.startsWith("sensor.") && state && !["unknown", "unavailable"].includes(state.state) && (state.attributes?.fbm?.fuente === "FBM" || state.attributes?.fuente === "FBM"))
      .filter(([, state]) => {
        const data = state.attributes.fbm || state.attributes;
        return Array.isArray(data.partidos) && Array.isArray(data.clasificacion);
      })
      .map(([id, state]) => ({ nombre: String(state.attributes?.friendly_name || id), entidad_datos: id }));
  }

  _data() {
    const entityId = this._selectedTeam()?.entidad_datos;
    if (!entityId) return { error: "Pendiente de conectar una fuente de datos oficiales de FBM." };
    const state = this._hass?.states?.[entityId];
    if (!state) return { error: "La entidad de datos no está disponible: " + entityId };
    if (["unknown", "unavailable"].includes(state.state)) return { error: "La entidad de datos no está disponible." };
    const data = state.attributes?.fbm || state.attributes;
    if (!data || data.fuente !== "FBM") {
      return { error: "Datos rechazados: la entidad debe identificar a FBM como fuente oficial." };
    }
    if (!Array.isArray(data.partidos) || !Array.isArray(data.clasificacion)) {
      return { error: "La entidad no contiene partidos y clasificación en el formato esperado." };
    }
    return { data };
  }

  _element(tag, text, className) {
    const el = document.createElement(tag);
    el.textContent = String(text ?? "");
    if (className) el.className = className;
    return el;
  }

  _experimentalState() {
    return this._experimental ||= { entry: null, status: null, release: "16", query: "", teams: [],
      selected: "", rounds: null, round: "", phaseName: "", start: "", end: "", schedule: null, standings: null, players: null, playersTeamId: "", playersEntryId: "", playerDetail: null, playerDetailTeamId: "", playerDetailPlayerId: "", playerStats: null, playerStatsTeamId: "", playerStatsPlayerId: "", playerStatsEntryId: "", showGroup: false, tab: "clasificacion", partidosTab: "fases", scheduleTeamId: "", scheduleEntryId: "", matchRound: "all", matchStart: "", matchEnd: "", lastScheduleUpdate: 0, lastStandingsUpdate: 0, lastPlayersUpdate: 0, photoDiagnostic: null, message: "", busy: false };
  }

  _experimentalPreferenceKey(entryId) {
    return fbmExperimentalPreferenceKey(this._hass, this._config, entryId);
  }

  _restoreExperimentalTeam(entryId) {
    return fbmRestoreExperimentalTeam(this._hass, this._config, entryId);
  }

  _saveExperimentalTeam(entryId, team) {
    const key = this._experimentalPreferenceKey(entryId);
    if (!key || !fbmExperimentalTeamIsValid(team)) return;
    const data = {};
    for (const field of ["id", "nombre", "club", "categoria", "temporada"]) data[field] = team[field];
    if (typeof team.escudo === "string" && team.escudo.length <= 1024) data.escudo = team.escudo;
    try { window.localStorage?.setItem(key, JSON.stringify(data)); } catch (_) { /* almacenamiento deshabilitado */ }
  }

  _clearExperimentalTeam(entryId) {
    const key = this._experimentalPreferenceKey(entryId);
    if (!key) return;
    try { window.localStorage?.removeItem(key); } catch (_) { /* almacenamiento deshabilitado */ }
  }

  _experimentalFavoritesKey(entryId) {
    const user = this._hass?.user?.id;
    if (typeof user !== "string" || !user || typeof entryId !== "string" || !entryId) return null;
    return "fbm-card:experimental-favoritos:v1:" + JSON.stringify([user, entryId]);
  }

  _experimentalFavorites(entryId) {
    const key = this._experimentalFavoritesKey(entryId);
    if (!key) return [];
    try {
      const values = JSON.parse(window.localStorage?.getItem(key) || "[]");
      if (!Array.isArray(values)) return [];
      return values.filter(team => fbmExperimentalTeamIsValid(team)).slice(0, 30);
    } catch (_) { return []; }
  }

  _isExperimentalFavorite(entryId, teamId) {
    return this._experimentalFavorites(entryId).some(team => team.id === teamId);
  }

  _toggleExperimentalFavorite(entryId, team) {
    const key = this._experimentalFavoritesKey(entryId);
    if (!key || !fbmExperimentalTeamIsValid(team)) return false;
    const favorites = this._experimentalFavorites(entryId);
    const exists = favorites.some(saved => saved.id === team.id);
    const updated = exists ? favorites.filter(saved => saved.id !== team.id) : [
      ...favorites.filter(saved => saved.id !== team.id),
      Object.fromEntries(["id", "nombre", "club", "categoria", "temporada", "escudo"].filter(field => field !== "escudo" || (typeof team.escudo === "string" && team.escudo.length <= 1024)).map(field => [field, team[field]]))
    ];
    if (updated.length > 30) return false;
    try { window.localStorage?.setItem(key, JSON.stringify(updated)); return true; }
    catch (_) { return false; }
  }

  _recentTeamKey(entryId) {
    const user = this._hass?.user?.id;
    if (typeof user !== "string" || !user || !entryId) return null;
    return "fbm-card:ultimo-equipo:v1:" + JSON.stringify([user, entryId]);
  }

  _saveRecentTeam(entryId, team) {
    if (!fbmExperimentalTeamIsValid(team)) return;
    const key = this._recentTeamKey(entryId);
    if (!key) return;
    const data = {};
    for (const prop of ["id", "nombre", "club", "categoria", "temporada"]) data[prop] = team[prop];
    if (typeof team.escudo === "string" && team.escudo.length <= 1024) data.escudo = team.escudo;
    try { window.localStorage?.setItem(key, JSON.stringify(data)); } catch (_) {}
  }

  _restoreRecentTeam(entryId) {
    const key = this._recentTeamKey(entryId);
    if (!key) return null;
    try {
      const value = JSON.parse(window.localStorage?.getItem(key) || "null");
      return fbmExperimentalTeamIsValid(value) ? value : null;
    } catch (_) { return null; }
  }

  async _initializeSearch() {
    if (this._searchInit || !this._hass?.callWS ||
        this._config?.modo_experimental !== true ||
        this._config?.tipo_tarjeta === "equipo") return;
    this._searchInit = true;
    // Discover the existing FBM session without registering a new device.
    await this._experimentalAction("status");
  }

  async _loadArchivedFixed(selected = this._restoreExperimentalTeam(this._experimentalState().entry)) {
    const state = this._experimentalState();
    if (!state.entry || !selected?.id || !this._hass?.callWS) return false;
    const entryId = state.entry, teamId = selected.id;
    let data;
    try {
      data = await this._hass.callWS({
        type: "fbm/competition/team_snapshot", entry_id: entryId, equipo: teamId
      });
    } catch (_) { return false; }
    if (state.entry !== entryId || state.selected !== teamId ||
        data?.found !== true || !Array.isArray(data.standings?.clasificacion))
      return false;
    state.standings = data.standings.clasificacion;
    state.standingsByRound = data.standings.clasificacion_por_jornada || null;
    state.lastStandingsUpdate = Date.now();
    if (Array.isArray(data.fixtures?.partidos)) {
      state.schedule = data.fixtures;
      state.scheduleTeamId = teamId;
      state.scheduleEntryId = entryId;
      state.lastScheduleUpdate = Date.now();
      state.showGroup = true;
    }
    state.archivedData = true;
    state.lastArchiveCheck = Date.now();
    return true;
  }

  _fixedCrestCandidates(state, team) {
    const standing = state.standings?.find(row => row.id === team.id);
    const normalize = value => String(value || "").trim().toUpperCase();
    const teamName = normalize(team.nombre);
    const fixtures = state.schedule?.partidos || [];
    const sources = [this._config.logo_equipo, team.escudo, standing?.escudo,
      state.schedule?.escudos?.[team.nombre], state.recoveredCrest];
    for (const match of fixtures) {
      if (normalize(match.local) === teamName) sources.push(match.img_local, match.escudo_local);
      if (normalize(match.visitante) === teamName) sources.push(match.img_visitante, match.escudo_visitante);
    }
    return [...new Set(sources.map(value => {
      if (typeof value !== "string" || !value) return "";
      if (/^data:image\/(png|jpeg|webp);base64,/.test(value)) return value;
      return this._officialLogoUrl(value) || (/^[a-z][a-z0-9+.-]*:/i.test(value) ? "" : this._apkCrestUrl(value));
    }).filter(Boolean))];
  }

  async _recoverFixedCrest(state, team) {
    if (state.crestLookup || !state.status?.sesion_vigente || !state.entry) return false;
    state.crestLookup = true;
    const entryId = state.entry;
    try {
      const response = await this._hass.callWS({
        type: "fbm/team/search", entry_id: entryId, texto: team.nombre, skip: 0
      });
      if (this._experimental !== state || state.entry !== entryId || state.selected !== team.id) return false;
      const found = response?.equipos?.find(row => row.id === team.id);
      if (typeof found?.escudo !== "string" || !found.escudo || found.escudo === state.recoveredCrest) return false;
      state.recoveredCrest = found.escudo;
      return true;
    } catch (_) {
      return false;
    }
  }

  _fixedFixtureCrests(state, team) {
    const crests = Object.assign(Object.create(null), state.fixtureCrests);
    for (const [name, image] of Object.entries(state.schedule?.escudos || {}))
      crests[fbmCrestKey(name)] ||= image;
    fbmAddFixtureCrests(this, crests, state.schedule?.partidos || []);
    for (const row of state.standings || []) {
      if (row.equipo && row.escudo)
        crests[fbmCrestKey(row.equipo)] ||= this._officialLogoUrl(row.escudo) || this._apkCrestUrl(row.escudo);
    }
    const logo = this._fixedCrestCandidates(state, team)[0];
    if (logo) crests[fbmCrestKey(team.nombre)] ||= logo;
    return crests;
  }

  async _loadFixedFixtureCrests(state, team) {
    if (state.fixtureCrestLookup || !state.archivedData || !state.status?.sesion_vigente) return;
    const matches = state.schedule?.partidos || [];
    const crests = this._fixedFixtureCrests(state, team);
    if (!matches.some(match => [match.local, match.visitante].some(name => name && !crests[fbmCrestKey(name)]))) return;
    const range = fbmFixtureCrestRange(matches);
    if (!range) return;
    state.fixtureCrestLookup = true;
    const entryId = state.entry;
    try {
      const data = await this._hass.callWS({
        type: "fbm/team/schedule", entry_id: entryId, equipo: team.id, ...range
      });
      if (this._experimental !== state || state.entry !== entryId ||
          state.selected !== team.id || !Array.isArray(data?.partidos)) return;
      state.fixtureCrests = Object.create(null);
      fbmAddFixtureCrests(this, state.fixtureCrests, data.partidos);
      this._render();
    } catch (_) {
      if (this._experimental === state && state.selected === team.id) state.fixtureCrestLookup = false;
    }
  }

  async _initializeFixed() {
    if (this._fixedInit || !this._hass?.callWS || this._config?.tipo_tarjeta !== "equipo") return;
    this._fixedInit = true;
    const state = this._experimentalState();
    if (state.busy) return;
    state.busy = true;
    try {
      const result = await this._hass.callWS({ type: "fbm/client/entries" });
      if (!Array.isArray(result.entries) || result.entries.length !== 1) throw new Error("Entrada FBM no disponible");
      state.entry = result.entries[0];
      state.status = await this._hass.callWS({ type: "fbm/client/status", entry_id: state.entry });
      const saved = this._restoreExperimentalTeam(state.entry);
      if (saved) {
        state.teams = [saved]; state.selected = saved.id;
        const archived = await this._loadArchivedFixed();
        if (!archived && state.status.sesion_vigente) {
          await this._loadStandings(state);
        }
        if (!this._fixedCrestCandidates(state, saved).length)
          await this._recoverFixedCrest(state, saved);
      }
    } catch (_) {
      state.message = "No se pudo actualizar la clasificación. Comprueba la conexión.";
    } finally { state.busy = false; this._render(); }
  }

  _fixedCardYaml(team) {
    if (!fbmExperimentalTeamIsValid(team)) return "";
    const quote = value => JSON.stringify(value);
    return [
      "type: custom:fbm-card", "title: " + quote(team.nombre),
      "modo_experimental: true", "tipo_tarjeta: equipo",
      "id_tarjeta: " + quote("fbm-fijo-" + team.id + "-" + Math.random().toString(36).slice(2, 10)),
      "equipo_fijo:",
      ...["id", "nombre", "club", "categoria", "temporada", ...(team.escudo ? ["escudo"] : [])]
        .map(field => "  " + field + ": " + quote(team[field]))
    ].join("\n");
  }

  _officialLogoUrl(value) {
    if (typeof value !== "string" || value.length > 1024) return "";
    try {
      const url = new URL(value);
      const host = url.hostname.toLowerCase();
      if (url.protocol !== "https:") return "";
      if (host === "fbm.es" || host.endsWith(".fbm.es") ||
          host === "appaficionfbm.gesdeportiva.es") return url.href;
    } catch (_) { /* no mostrar URLs no verificadas */ }
    return "";
  }

  _apkCrestUrl(value) {
    if (typeof value !== "string" || !value.trim() || value.length > 1024 || /[\x00-\x1f\x7f]/.test(value)) return "";
    try {
      return "https://appaficionfbm.gesdeportiva.es/imagenes.ashx?tipo=escudo&id=" + encodeURIComponent(value.trim());
    } catch (_) { return ""; }
  }

  _experimentalMatches() {
    const state = this._experimentalState();
    const matches = Array.isArray(state.schedule?.partidos) ? state.schedule.partidos : [];
    if (state.showGroup) return matches;
    const name = state.teams.find(team => team.id === state.selected)?.nombre;
    if (typeof name !== "string" || !name.trim()) return [];
    const target = name.trim().toLowerCase();
    return matches.filter(match => [match.local, match.visitante].some(value =>
      typeof value === "string" && value.trim().toLowerCase() === target));
  }

  _toggleExperimentalGroup() {
    const state = this._experimentalState();
    state.showGroup = !state.showGroup;
    this._render();
  }

  _roundDateLabel(matches) {
    const dates = [...new Set(matches.map(game => game?.fecha)
      .filter(value => typeof value === "string" && /^\d{2}\/\d{2}\/\d{4}$/.test(value)))];
    dates.sort((a, b) => fbmFixtureDateKey(a).localeCompare(fbmFixtureDateKey(b)));
    if (!dates.length) return "";
    if (dates.length === 1) return dates[0];
    return dates[0] + " – " + dates[dates.length - 1];
  }

  _fixedScheduleDates(state) {
    const today = new Date();
    const start = new Date(today);
    start.setDate(start.getDate() - 45);
    const end = new Date(today);
    end.setDate(end.getDate() + 75);
    const iso = date => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")].join("-");
    return { desde: state.matchStart || iso(start), hasta: state.matchEnd || iso(end) };
  }

  _fixedMatchesAvailable(state, teamId) {
    return state.scheduleEntryId === state.entry && state.scheduleTeamId === teamId &&
      Array.isArray(state.schedule?.partidos);
  }

  async _experimentalPlayerDetail(playerId) {
    const state = this._experimentalState();
    if (state.busy || !state.entry || !state.selected || !this._hass?.callWS ||
        typeof playerId !== "string" || !playerId.trim()) return;
    const teamId = state.selected, entryId = state.entry;
    const roster = state.playersTeamId === teamId && state.playersEntryId === entryId
      ? state.players : null;
    if (!Array.isArray(roster) || !roster.some(player => player.id === playerId)) return;
    if (state.playerDetailTeamId === teamId && state.playerDetailPlayerId === playerId && state.playerDetail) {
      state.playerDetail = null; state.playerDetailTeamId = ""; state.playerDetailPlayerId = "";
      if (this._config.tipo_tarjeta !== "jugador") {
        state.playerStats = null; state.playerStatsTeamId = ""; state.playerStatsPlayerId = ""; state.playerStatsEntryId = "";
      }
      this._render();
      return;
    }
    state.busy = true; state.message = ""; state.playerDetail = null;
    state.playerDetailTeamId = ""; state.playerDetailPlayerId = "";
    if (this._config.tipo_tarjeta !== "jugador") {
      state.playerStats = null; state.playerStatsTeamId = ""; state.playerStatsPlayerId = ""; state.playerStatsEntryId = "";
    }
    this._render();
    try {
      const data = await this._hass.callWS({
        type: "fbm/player/detail", entry_id: entryId, jugador: playerId
      });
      if (!data?.jugador || data.jugador.id !== playerId) throw new Error("Ficha no válida");
      if (state.entry !== entryId || state.selected !== teamId) return;
      state.playerDetail = data.jugador;
      state.playerDetailTeamId = teamId;
      state.playerDetailPlayerId = playerId;
    } catch (_) {
      if (state.entry === entryId && state.selected === teamId)
        state.message = "No se pudo obtener la ficha de este jugador desde FBM.";
    } finally { state.busy = false; this._render(); }
    if (this._experimental === state && state.entry === entryId && state.selected === teamId &&
        state.playerDetailPlayerId === playerId && !state.playerStats)
      await this._experimentalPlayerStats(playerId);
  }

  async _experimentalPlayerStats(playerId, {quiet = false} = {}) {
    const state = this._experimentalState();
    if (state.busy || !state.entry || !state.selected || !this._hass?.callWS ||
        typeof playerId !== "string" || !playerId.trim()) return;
    const entryId = state.entry, teamId = state.selected;
    const roster = state.playersTeamId === teamId && state.playersEntryId === entryId
      ? state.players : null;
    if (!Array.isArray(roster) || !roster.some(player => player.id === playerId)) return;
    state.busy = true; state.message = "";
    if (this._config.tipo_tarjeta !== "jugador") {
      state.playerStats = null; state.playerStatsTeamId = ""; state.playerStatsPlayerId = ""; state.playerStatsEntryId = "";
    }
    this._render();
    try {
      const data = await this._hass.callWS({
        type: "fbm/player/stats", entry_id: entryId, equipo: teamId, jugador: playerId
      });
      if (!data || data.jugador !== playerId || data.equipo !== teamId ||
          !Array.isArray(data.partidos?.partidos) || !data.globales?.estadisticas) {
        throw new Error("Estadísticas FBM no válidas");
      }
      if (this._experimental !== state || state.entry !== entryId || state.selected !== teamId ||
          state.playersTeamId !== teamId || state.playersEntryId !== entryId) return;
      state.playerStats = data;
      state.playerStatsTeamId = teamId;
      state.playerStatsPlayerId = playerId;
      state.playerStatsEntryId = entryId;
    } catch (_) {
      if (!quiet && state.entry === entryId && state.selected === teamId)
        state.message = "FBM no ha facilitado estadísticas avanzadas válidas para este jugador.";
    } finally { state.busy = false; this._render(); }
  }

  async _experimentalAction(action) {
    const state = this._experimentalState();
    if (state.busy || !this._hass?.callWS) return;
    state.busy = true; state.message = ""; this._render();
    let remoteAttempted = false;
    try {
      if (action === "status") {
        const data = await this._hass.callWS({ type: "fbm/client/entries" });
        if (!Array.isArray(data.entries) || data.entries.length !== 1) throw new Error("No hay una única integración FBM disponible.");
        if (state.entry && state.entry !== data.entries[0]) {
          state.teams = []; state.selected = ""; state.rounds = null; state.round = "";
          state.schedule = null; state.standings = null; state.showGroup = false;
        }
        state.entry = data.entries[0];
        state.status = await this._hass.callWS({ type: "fbm/client/status", entry_id: state.entry });
        if (!state.selected && !state.teams.length) {
          const saved = this._restoreExperimentalTeam(state.entry);
          if (saved) { state.teams = [saved]; state.selected = saved.id; }
        }
      } else {
        if (!state.entry) throw new Error("Comprueba primero el estado de la integración.");
        const common = { entry_id: state.entry };
        if (action === "create") {
          await this._hass.callWS({ type: "fbm/client/create_identity", ...common });
          state.status = await this._hass.callWS({ type: "fbm/client/status", ...common });
          state.message = "Identidad local creada.";
        } else if (action === "register" || action === "recover_registration" || action === "connect") {
          if (!state.release.trim()) throw new Error("Indica una versión para el perfil experimental.");
          if (action === "connect") { state.schedule = null; state.standings = null; state.rounds = null; state.round = ""; }
          remoteAttempted = true;
          await this._hass.callWS({ type: `fbm/client/${action}`, ...common, android_release: state.release.trim() });
          state.status = await this._hass.callWS({ type: "fbm/client/status", ...common });
          state.message = action === "connect" ? "Acceso solicitado; puedes probar la búsqueda." : "Candidato guardado; falta validar la conexión.";
        } else if (action === "search") {
          if (!state.query.trim()) throw new Error("Escribe el nombre de un equipo.");
          remoteAttempted = true;
          const data = await this._hass.callWS({ type: "fbm/team/search", ...common, texto: state.query.trim(), skip: 0 });
          state.teams = Array.isArray(data.equipos) ? data.equipos : [];
          state.selected = ""; this._resetTeamData(state);
          state.message = state.teams.length ? "Elige un equipo, categoría y temporada." : "No se han encontrado equipos.";
        } else if (action === "fix_team") {
          const selected = state.teams.find(team => team.id === state.selected);
          if (!selected) throw new Error("Elige un equipo.");
          this._saveExperimentalTeam(state.entry, selected);
          state.message = "Equipo fijado en esta tarjeta.";
          this._resetTeamData(state);
          if (!await this._loadArchivedFixed() && state.status?.sesion_vigente) {
            remoteAttempted = true;
            await this._loadStandings(state);
          }
          if (!this._fixedCrestCandidates(state, selected).length)
            await this._recoverFixedCrest(state, selected);
        } else if (action === "phases") {
          if (!state.selected) throw new Error("Elige un equipo.");
          remoteAttempted = true;
          const data = await this._hass.callWS({ type: "fbm/team/phases", ...common, equipo: state.selected });
          if (!Array.isArray(data.rondas)) throw new Error("Respuesta de fases no válida.");
          state.rounds = data.rondas; state.round = ""; state.phaseName = data.nombre_fase || ""; state.schedule = null;
          state.message = state.rounds.length ? "Elige una ronda." : "Fase sin rondas: se utilizará el grupo actual.";
        } else if (action === "schedule") {
          if (this._config.mostrar_horarios !== true) throw new Error("Horarios desactivados en esta versión.");
          if (!state.selected || !state.start || !state.end || !Array.isArray(state.rounds) || (state.rounds.length && !state.round)) throw new Error("Elige equipo, fase y fechas.");
          const request = { type: state.rounds.length ? "fbm/team/schedule_round" : "fbm/team/schedule", ...common,
            equipo: state.selected, desde: state.start, hasta: state.end };
          if (state.rounds.length) request.ronda = state.round;
          remoteAttempted = true;
          state.schedule = await this._hass.callWS(request);
        } else if (action === "fixed_schedule" || action === "refresh_schedule") {
          if (!state.selected || state.status?.sesion_vigente !== true) throw new Error("Equipo o sesión no disponible.");
          const range = this._fixedScheduleDates(state);
          const first = new Date(range.desde + "T12:00:00");
          const last = new Date(range.hasta + "T12:00:00");
          if (!Number.isFinite(first.getTime()) || !Number.isFinite(last.getTime()) ||
              first > last || (last.getTime() - first.getTime()) > 125 * 86400000)
            throw new Error("Selecciona un periodo válido de hasta 125 días.");
          const teamId = state.selected, entryId = state.entry;
          remoteAttempted = true;
          const data = await this._hass.callWS({
            type: "fbm/team/schedule", ...common, equipo: teamId,
            desde: range.desde, hasta: range.hasta
          });
          if (state.selected !== teamId || state.entry !== entryId) return;
          if (!data || !Array.isArray(data.partidos)) throw new Error("Calendario FBM no válido.");
          state.schedule = data; state.scheduleTeamId = teamId;
          state.scheduleEntryId = entryId;
          if (action !== "refresh_schedule") { state.matchRound = "all"; state.showGroup = true; }
          state.lastScheduleUpdate = Date.now();
        } else if (action === "players" || action === "refresh_players") {
          if (!state.selected) throw new Error("Elige un equipo.");
          if (action !== "refresh_players") { state.players = null; state.playersTeamId = ""; state.playersEntryId = ""; state.photoDiagnostic = null; }
          remoteAttempted = true;
          const selectedTeam = state.selected, selectedEntry = state.entry;
          const hass = this._hass;
          const scope = fbmRosterScope(selectedEntry);
          const team = state.teams.find(item => item.id === selectedTeam);
          const data = await hass.callWS({ type: "fbm/team/players", ...common, equipo: selectedTeam });
          // Reject responses arriving after a card changed team or entry.
          if (state.selected !== selectedTeam || state.entry !== selectedEntry) return;
          if (!data || !Array.isArray(data.jugadores)) throw new Error("Plantilla FBM no válida.");
          if (team) {
            const connection = hass.connection || hass;
            let rosters = fbmLoadedRosters.get(connection);
            if (!rosters) fbmLoadedRosters.set(connection, rosters = new Map());
            const key = JSON.stringify([scope, selectedTeam]);
            rosters.delete(key);
            rosters.set(key, {scope, team, players: data.jugadores});
            if (rosters.size > 100) rosters.delete(rosters.keys().next().value);
          }
          state.players = data.jugadores; state.playersTeamId = selectedTeam;
          state.playersEntryId = selectedEntry; state.lastPlayersUpdate = Date.now();
          if (action !== "refresh_players" || !data.jugadores.some(player => player.id === state.playerDetailPlayerId)) {
            state.playerDetail = null; state.playerDetailTeamId = ""; state.playerDetailPlayerId = "";
            state.playerStats = null; state.playerStatsTeamId = ""; state.playerStatsPlayerId = ""; state.playerStatsEntryId = "";
          }
          if (action !== "refresh_players")
            state.message = data.jugadores.length ? "Plantilla consultada desde FBM." : "FBM devolvió una plantilla vacía para este equipo.";
        } else if (action === "photo_diagnostic") {
          if (this._config?.tipo_tarjeta !== "equipo" || !state.selected ||
              state.status?.sesion_vigente !== true) throw new Error("Equipo o sesión no disponible.");
          const selectedTeam = state.selected, selectedEntry = state.entry;
          state.photoDiagnostic = null;
          remoteAttempted = true;
          const data = await this._hass.callWS({
            type: "fbm/team/diagnostic", ...common, equipo: selectedTeam,
            kind: "roster", desde: "", hasta: ""
          });
          if (state.selected !== selectedTeam || state.entry !== selectedEntry) return;
          // Never display raw responses or identifiers. Show only allowlisted
          // format metadata already sanitized by the backend diagnostic.
          const info = data?.shape?.player_photo_format || {};
          const allowed = {
            kind: ["null","other","empty","https_url","http_url","inline_data","relative_path","image_filename","opaque_reference"],
            length_band: ["0","1-64","65-256","257-1024","1025-16384","16385+"],
            text_form: ["json","xml","html","absolute_url","relative_url","hex","base64","other"],
            hex_decoded_kind: ["png","jpeg","webp","utf8_url","utf16le_url","json","utf16le_json","utf8_text","utf16le_text","binary_or_encoded","invalid"],
            base64_magic: ["png","jpeg","webp","gif","other","invalid"],
            decoded_text_form: ["xml","json","url","html","other"],
            utf16le_reference_form: ["absolute_url","embedded_url","inline_image","json_like","relative_path","base64_or_identifier","opaque_text","invalid"],
            utf16le_inner_magic: ["png","jpeg","webp","other","invalid_base64"]
          };
          const parts = Object.entries(allowed)
            .filter(([key, values]) => typeof info[key] === "string" && values.includes(info[key]))
            .map(([key]) => key + "=" + info[key]);
          if (info.official_fbm_host_present === true) parts.push("official_fbm_host_present=true");
          else if (info.official_fbm_host_present === false) parts.push("official_fbm_host_present=false");
          state.photoDiagnostic = data?.ok === true
            ? (parts.length ? parts.join(" · ") : "FBM no ha devuelto un formato de fotografía reconocible.")
            : "Diagnóstico no disponible: revisa la sesión y vuelve a consultar.";
        } else if (action === "standings") {
          if (!state.selected) throw new Error("Elige un equipo.");
          const team = state.teams.find(item => item.id === state.selected);
          if (this._config.tipo_tarjeta !== "equipo" && !state.standings && team &&
              await this._loadArchivedFixed(team)) return;
          remoteAttempted = true;
          await this._loadStandings(state);
        }
      }
    } catch (_) {
      if (remoteAttempted && ["register", "recover_registration", "connect", "search", "phases", "schedule", "fixed_schedule", "refresh_schedule", "standings", "players", "refresh_players"].includes(action) && state.entry) {
        try { state.status = await this._hass.callWS({ type: "fbm/client/status", entry_id: state.entry }); }
        catch (_) {
          state.status = { ...state.status, sesion_vigente: false };
          if (action === "register" || action === "recover_registration") state.status.registro_pendiente = true;
        }
      }
      state.message = action === "register" || action === "recover_registration"
        ? "No se pudo confirmar el registro. El servidor podría haberlo procesado; no se repetirá automáticamente."
        : "No se pudo completar la operación. Comprueba la integración, los datos y la conexión.";
    } finally { state.busy = false; this._render(); }
  }

  async _loadStandings(state) {
    const data = await this._hass.callWS({
      type: "fbm/team/standings", entry_id: state.entry, equipo: state.selected
    });
    if (!Array.isArray(data?.clasificacion)) throw new Error("Clasificación no válida.");
    state.standings = data.clasificacion;
    state.lastStandingsUpdate = Date.now();
  }

  _resetTeamData(state) {
    Object.assign(state, {
      archivedData: false, lastArchiveCheck: 0, schedule: null, standings: null,
      standingsByRound: null, rankingRound: null,
      recoveredCrest: "", crestLookup: false, fixtureCrests: null, fixtureCrestLookup: false,
      players: null, playerDetail: null, playerStats: null, photoDiagnostic: null,
      lastStandingsUpdate: 0, lastPlayersUpdate: 0, lastScheduleUpdate: 0,
      rounds: null, round: "", phaseName: "", matchRound: "all", showGroup: false,
      tab: "clasificacion", partidosTab: "fases", showTeamDetail: false
    });
  }

  async _loadFollowedPlayer() {
    const {equipo_fijo: team, jugador_fijo: player, tipo_tarjeta: mode} = this._config;
    if (mode !== "jugador" || !team?.id || !player?.id || !this._hass?.callWS) return;
    const state = this._experimentalState();
    if (state.busy || state.players) return;
    state.busy = true;
    state.message = "";
    this._render();
    try {
      const {entries} = await this._hass.callWS({type: "fbm/client/entries"});
      if (entries?.length !== 1) throw Error("Entrada FBM no disponible");
      const entry = entries[0];
      const {jugadores} = await this._hass.callWS({type: "fbm/team/players", entry_id: entry, equipo: team.id});
      const member = Array.isArray(jugadores) && jugadores.find(item => item?.id === player.id);
      if (!member) {
        state.message = "El jugador ya no figura en la plantilla de este equipo.";
        return;
      }
      state.entry = entry;
      state.selected = team.id;
      state.playersTeamId = team.id;
      state.playersEntryId = entry;
      state.players = [member];
      state.followedTeamName = member.equipo?.trim();
    } catch (_) {
      state.message = "No se pudo consultar la plantilla de FBM.";
    } finally {
      state.busy = false;
      if (this._experimental === state) this._render();
    }
    if (this._experimental === state && state.players && !team.nombre?.trim() && !state.followedTeamName) {
      try {
        const result = await this._hass.callWS({
          type: "fbm/player/search_selection", entry_id: state.entry, jugador: player.id
        });
        if (this._experimental === state && result?.jugador?.id === player.id &&
            result.equipo?.id === team.id && result.equipo.nombre?.trim()) {
          state.followedTeamName = result.equipo.nombre.trim();
          this._render();
        }
      } catch (_) {
        // The roster and statistics remain available if the team name cannot be resolved.
      }
    }
    if (this._experimental === state && state.players && !team.nombre?.trim() && !state.followedTeamName) {
      try {
        const snapshot = await this._hass.callWS({
          type: "fbm/competition/team_snapshot", entry_id: state.entry, equipo: team.id
        });
        const row = snapshot?.standings?.clasificacion?.find(item => item.id === team.id);
        if (this._experimental === state && row?.nombre?.trim()) {
          state.followedTeamName = row.nombre.trim();
          this._render();
        }
      } catch (_) {
        // The archive is optional for followed players.
      }
    }
    const member = state.players?.[0];
    if (this._experimental === state && member &&
        [member.puntos_totales, member.faltas_por_partido, member.valoracion_por_partido]
          .some(value => !Number.isFinite(value))) {
      await this._experimentalPlayerStats(player.id, {quiet: true});
    }
  }

  _renderExperimental(card) {
    const state = this._experimentalState();
    if (this._config.tipo_tarjeta === "jugador") {
      const {equipo_fijo: team, jugador_fijo: player} = this._config;
      const teamName = team?.nombre?.trim() || state.followedTeamName;
      if (teamName) card.append(this._element("p", teamName, "muted"));
      if (state.players) {
        renderFBMRoster(this, card, state.players, team, state,
          id => this._experimentalPlayerDetail(id), id => this._experimentalPlayerStats(id), {showCount: false});
      } else if (state.busy) {
        card.append(this._element("p", "Consultando jugador…", "muted"));
      } else if (!team?.id || !player?.id) {
        card.append(this._element("p", "Elige un equipo y un jugador en el editor de la tarjeta.", "muted"));
      } else if (this._hass?.callWS) {
        const retry = this._element("button", "Reintentar", "fbm-action");
        retry.type = "button";
        retry.addEventListener("click", () => this._loadFollowedPlayer());
        card.append(retry);
      }
      if (state.message) card.append(this._element("p", state.message, "muted"));
      return;
    }
    card.append(this._element("h2", this._config.title || "🏀 FBM Card"));
    const button = (label, action, enabled = true) => {
      const el = this._element("button", label); el.type = "button"; el.disabled = state.busy || !enabled;
      el.addEventListener("click", () => this._experimentalAction(action)); card.append(el);
    };
    const input = (labelText, key, type = "text") => {
      const label = this._element("label", labelText + " ");
      const el = document.createElement("input"); el.type = type; el.value = state[key];
      el.addEventListener("input", event => { state[key] = event.target.value; });
      label.append(el); card.append(label);
    };
    // Session discovery is automatic; expose manual retry only when needed.
    if (!state.status || state.status.sesion_vigente !== true)
      button("Reintentar conexión", "status", !!this._hass?.callWS);
    if (state.status) {
      const connected = state.status.sesion_vigente === true;
      if (!connected && state.status.sesion_en_memoria)
        card.append(this._element("p", "La sesión de FBM necesita reconexión.", "muted"));
      if (state.status.registro_pendiente) card.append(this._element("p", "Hay un registro pendiente o incierto. No se reintentará hasta que se recupere de forma segura.", "muted"));
      if (!state.status.identidad_creada) button("Crear identidad local", "create", true);
      if (!connected && (state.status.candidato_guardado || state.status.identidad_creada)) input("Versión del perfil Android", "release");
      if (state.status.identidad_creada && !state.status.candidato_guardado && !state.status.registro_pendiente) button("Registrar dispositivo en FBM", "register");
      if (state.status.registro_pendiente) {
        card.append(this._element("p", "Recuperar envía una nueva solicitud de registro con la misma identidad.", "muted"));
        button("Recuperar registro pendiente", "recover_registration");
      }
      if (!connected) button("Conectar", "connect", state.status.candidato_guardado);
      const fixed = this._config.tipo_tarjeta === "equipo";
      const selected = state.teams.find(team => team.id === state.selected);
      const pinned = fixed ? this._restoreExperimentalTeam(state.entry) : selected;
      const editing = fixed && !pinned;
      const showDetails = fixed ? !!pinned && !editing : !!pinned && state.showTeamDetail;
      const favorites = this._experimentalFavorites(state.entry);
      if (fixed && editing && favorites.length) {
        const label = this._element("label", "Elegir entre mis favoritos:");
        const select = document.createElement("select");
        const empty = this._element("option", "Selecciona un favorito"); empty.value = ""; select.append(empty);
        for (const team of favorites) {
          const option = this._element("option", [team.nombre, team.categoria, team.temporada].join(" · "));
          option.value = team.id; select.append(option);
        }
        select.addEventListener("change", event => {
          const team = favorites.find(item => item.id === event.target.value);
          if (!team) return;
          state.teams = [team]; state.selected = team.id; this._resetTeamData(state);
          this._render();
        });
        label.append(select); card.append(label);
      }
      if (showDetails) {
        const header = this._element("div", "", "team-header");
        const logos = this._fixedCrestCandidates(state, pinned);
        if (logos.length) {
          const img = document.createElement("img");
          img.src = logos.shift(); img.alt = "Escudo oficial de " + pinned.nombre;
          img.className = "team-logo"; img.loading = "lazy";
          img.addEventListener("error", async () => {
            if (logos.length) {
              img.src = logos.shift();
              return;
            }
            img.replaceWith(this._element("span", "🏀", "team-logo-placeholder"));
            if (await this._recoverFixedCrest(state, pinned)) this._render();
          });
          header.append(img);
        } else header.append(this._element("span", "🏀", "team-logo-placeholder"));
        header.append(this._element("h3", pinned.nombre));
        card.append(header);
        card.append(this._element("p", [pinned.club, pinned.categoria, pinned.temporada].join(" · "), "muted"));
        const tabs = this._element("div", "", "fbm-tabs");
        for (const [name, title] of [["partidos", "Partidos"], ["clasificacion", "Clasificación"], ["jugadores", "Jugadores"]]) {
          const tab = this._element("button", title);
          tab.type = "button"; tab.className = "fbm-tab";
          tab.setAttribute("aria-pressed", String((state.tab || "clasificacion") === name));
          tab.addEventListener("click", () => {
            state.tab = name; this._render();
            if (!connected || !pinned?.id || state.busy) return;
            if (name === "clasificacion" && !Array.isArray(state.standings))
              void this._experimentalAction("standings");
            if (name === "partidos") {
              const cached = this._fixedMatchesAvailable(state, pinned.id);
              const stale = !state.lastScheduleUpdate || Date.now() - state.lastScheduleUpdate >= 15 * 60 * 1000;
              if (!cached) void this._experimentalAction("fixed_schedule");
              else if (!state.archivedData && stale) void this._experimentalAction("refresh_schedule");
              else if (state.partidosTab === "jornadas") void this._loadFixedFixtureCrests(state, pinned);
            }
            if (name === "jugadores") {
              const cached = state.playersEntryId === state.entry &&
                state.playersTeamId === pinned.id && Array.isArray(state.players);
              const stale = !state.lastPlayersUpdate ||
                Date.now() - state.lastPlayersUpdate >= 15 * 60 * 1000;
              if (!cached || stale)
                void this._experimentalAction(cached ? "refresh_players" : "players");
            }
          });
          tabs.append(tab);
        }
        card.append(tabs);
        if (state.tab === "clasificacion" && !state.standings && state.busy)
          card.append(this._element("p", "Consultando clasificación…", "muted"));
        if (state.tab === "partidos") {
          if (this._fixedMatchesAvailable(state, pinned.id))
            renderFBMTeamForm(this, card, state.schedule.partidos, pinned.nombre);
          const subtabs = this._element("div", "", "fbm-tabs");
          for (const [name, title] of [["fases", "Fases"], ["jornadas", "Jornadas"]]) {
            const sub = this._element("button", title);
            sub.type = "button"; sub.className = "fbm-tab";
            sub.setAttribute("aria-pressed", String((state.partidosTab || "fases") === name));
            sub.addEventListener("click", () => {
              state.partidosTab = name; this._render();
              if (connected && !this._fixedMatchesAvailable(state, pinned.id))
                this._experimentalAction("fixed_schedule");
              else if (name === "jornadas") void this._loadFixedFixtureCrests(state, pinned);
            });
            subtabs.append(sub);
          }
          card.append(subtabs);
          const controls = this._element("div", "", "fbm-match-controls");
          const range = this._fixedScheduleDates(state);
          for (const [label, key, value] of [["Desde", "matchStart", range.desde], ["Hasta", "matchEnd", range.hasta]]) {
            const field = this._element("label", label);
            const picker = document.createElement("input"); picker.type = "date"; picker.value = value;
            picker.disabled = state.busy;
            picker.addEventListener("change", event => { state[key] = event.target.value; });
            field.append(picker); controls.append(field);
          }
          card.append(controls);
          const hasSchedule = this._fixedMatchesAvailable(state, pinned.id);
          if (!hasSchedule) {
            card.append(this._element("p", state.busy ? "Consultando los partidos oficiales..." :
              "El calendario se consulta automáticamente al abrir Partidos.", "fbm-player-caption"));
          } else {
            const all = state.schedule.partidos;
            const rounds = [...new Set(all.map(match => match.jornada)
              .filter(value => Number.isInteger(value)))].sort((a, b) => a - b);
            if (state.partidosTab === "fases") {
              const heading = this._element("h4", state.phaseName || "Fase y grupo actual", "fbm-subheading");
              card.append(heading);
              const phase = this._element("p", "Jornadas con partidos: " + rounds.length +
                " · Enfrentamientos oficiales: " + all.length, "fbm-player-caption");
              card.append(phase);
              if (Number.isInteger(state.schedule.jornada_actual))
                card.append(this._element("p", "Jornada actual: " + state.schedule.jornada_actual, "fbm-player-caption"));
              const jump = this._element("button", "Ver enfrentamientos por jornada", "fbm-action");
              jump.type = "button"; jump.addEventListener("click", () => {
                state.partidosTab = "jornadas"; this._render();
                void this._loadFixedFixtureCrests(state, pinned);
              }); card.append(jump);
            } else {
              const roundSelector = this._element("label", "Seleccionar jornada");
              const selector = document.createElement("select");
              const optAll = this._element("option", "Todas las jornadas"); optAll.value = "all";
              selector.append(optAll);
              for (const number of rounds) {
                const dateText = this._roundDateLabel(all.filter(game => game.jornada === number));
                const option = this._element("option", "Jornada " + number + (dateText ? " · " + dateText : ""));
                option.value = String(number); selector.append(option);
              }
              selector.value = rounds.some(n => String(n) === state.matchRound) ? state.matchRound : "all";
              selector.addEventListener("change", event => {
                state.matchRound = event.target.value; this._render();
              });
              roundSelector.append(selector); card.append(roundSelector);
              const roundMatches = state.matchRound === "all" ? all :
                all.filter(game => String(game.jornada) === state.matchRound);
              const toggle = this._element("button", state.showGroup ? "Ver solo mi equipo" : "Ver todo el grupo", "fbm-action");
              toggle.type = "button";
              toggle.setAttribute("aria-pressed", String(!state.showGroup));
              toggle.addEventListener("click", () => { state.showGroup = !state.showGroup; this._render(); });
              card.append(toggle);
              const teamName = pinned.nombre.trim().toLowerCase();
              const filtered = state.showGroup ? roundMatches : roundMatches.filter(game =>
                [game.local, game.visitante].some(value => typeof value === "string" &&
                  value.trim().toLowerCase() === teamName));
              card.append(this._element("p", filtered.length + (state.showGroup ?
                " enfrentamientos del grupo" : " partidos de tu equipo"), "fbm-section-subtitle"));
              if (!filtered.length) card.append(this._element("p", "FBM no devuelve partidos en esta jornada.", "fbm-player-caption"));
              const crests = this._fixedFixtureCrests(state, pinned);
              renderFBMFixtures(this, card, filtered, undefined, crests);
            }
          }
        }
        if (state.tab === "jugadores") {
          // Opening this tab refreshes stale/missing rosters automatically.
          // Keep an explicit retry only for failed or unavailable data.
          if (!Array.isArray(state.players) && !state.busy)
            button("Reintentar plantilla", "players", connected && !!pinned?.id);
          if (this._config.mostrar_diagnostico === true)
            button("Diagnosticar fotos", "photo_diagnostic", connected && !!pinned?.id);
          if (state.photoDiagnostic) card.append(this._element("p",
            "Formato de fotografía (sin datos personales): " + state.photoDiagnostic, "fbm-player-caption"));
          const roster = state.playersEntryId === state.entry && state.playersTeamId === pinned?.id
            ? state.players : null;
          if (!Array.isArray(roster)) {
            card.append(this._element("p", "Consulta la plantilla para ver nombres y estadísticas oficiales.", "muted"));
          } else if (!roster.length) {
            card.append(this._element("p", "FBM no ha devuelto jugadores para este equipo.", "muted"));
          } else {
            renderFBMRoster(this, card, roster, pinned, state,
              id => this._experimentalPlayerDetail(id), id => this._experimentalPlayerStats(id));
          }
        }
      } else {
        if (fixed && !pinned && connected) {
          const recent = this._restoreRecentTeam(state.entry);
          if (recent) {
            const use = this._element("button", "Fijar último equipo buscado: " + recent.nombre);
            use.type = "button"; use.disabled = state.busy;
            use.addEventListener("click", () => {
              state.teams = [recent]; state.selected = recent.id;
              this._experimentalAction("fix_team");
            });
            card.append(use);
          }
        }
        input("Buscar equipo", "query");
        button("Buscar", "search", connected);
      }
      if (!fixed && !showDetails && favorites.length) {
        const label = this._element("label", "Mis equipos favoritos:");
        const select = document.createElement("select");
        const empty = this._element("option", "Selecciona un favorito"); empty.value = ""; select.append(empty);
        for (const team of favorites) {
          const option = this._element("option", [team.nombre, team.categoria, team.temporada].join(" · "));
          option.value = team.id; select.append(option);
        }
        select.addEventListener("change", event => {
          const team = favorites.find(item => item.id === event.target.value);
          if (!team) return;
          state.teams = [team]; state.selected = team.id; this._resetTeamData(state);
          this._render();
        });
        label.append(select); card.append(label);
      }
      if (state.teams.length && !showDetails) {
        const label = this._element("label", "Equipo, categoría y temporada: ");
        const select = document.createElement("select");
        select.disabled = state.busy;
        const empty = this._element("option", "Selecciona un equipo"); empty.value = ""; select.append(empty);
        for (const team of state.teams) {
          const option = this._element("option", `${team.nombre} | ${team.club} | ${team.categoria} | ${team.temporada}`);
          option.value = team.id; select.append(option);
        }
        select.value = state.selected;
        select.addEventListener("change", event => {
          state.selected = event.target.value; this._resetTeamData(state);
          const selectedTeam = state.teams.find(team => team.id === state.selected);
          if (selectedTeam && this._config.tipo_tarjeta !== "equipo") this._saveExperimentalTeam(state.entry, selectedTeam);
          if (selectedTeam) this._saveRecentTeam(state.entry, selectedTeam);
          else if (!state.selected) this._clearExperimentalTeam(state.entry);
          this._render();
        });
        label.append(select); card.append(label);
        if (fixed) button("Fijar este equipo en la tarjeta", "fix_team", !!state.selected && connected);
        else {
          const consult = this._element("button", "Consultar equipo");
          consult.type = "button"; consult.disabled = state.busy || !state.selected || !connected;
          consult.addEventListener("click", () => {
            state.showTeamDetail = true;
            if (state.standings) this._render();
            else void this._experimentalAction("standings");
          });
          card.append(consult);
          const current = state.teams.find(team => team.id === state.selected);
          if (current) {
            const favorite = this._isExperimentalFavorite(state.entry, current.id);
            const toggle = this._element("button", favorite ? "★ Quitar de favoritos" : "☆ Añadir a favoritos");
            toggle.type = "button";
            toggle.disabled = state.busy;
            toggle.addEventListener("click", () => {
              const saved = this._toggleExperimentalFavorite(state.entry, current);
              state.message = saved ? "Favoritos actualizados. Puedes crear una tarjeta independiente para este equipo." : "No se pudieron guardar los favoritos en este navegador.";
              this._render();
            });
            card.append(toggle);
          }
          if (favorites.length) {
            const summary = this._element("p", "Mis favoritos: " + favorites.map(team => team.nombre + " (" + team.categoria + ")").join(", "), "muted");
            card.append(summary);
          }
          const copy = this._element("button", "Copiar tarjeta independiente de este equipo");
          copy.type = "button"; copy.disabled = state.busy || !state.selected;
          copy.addEventListener("click", async () => {
            const team = state.teams.find(t => t.id === state.selected);
            if (!team) return;
            try {
              await navigator.clipboard.writeText(this._fixedCardYaml(team));
              state.message = "Configuración copiada. Añade otra tarjeta manual y pega el YAML.";
            } catch (_) {
              state.message = "El navegador no permite copiar. Utiliza el editor de tarjetas de HA.";
            }
            this._render();
          });
          card.append(copy);
        }
        if (this._config.mostrar_horarios === true) button("Consultar fase y rondas", "phases", !!state.selected && connected);
        if (this._config.mostrar_horarios === true && Array.isArray(state.rounds)) {
          card.append(this._element("p", "Fase: " + state.phaseName, "muted"));
          if (state.rounds.length) {
            const roundLabel = this._element("label", "Ronda: ");
            const roundSelect = document.createElement("select");
            roundSelect.disabled = state.busy;
            const placeholder = this._element("option", "Selecciona una ronda"); placeholder.value = ""; roundSelect.append(placeholder);
            for (const round of state.rounds) {
              const option = this._element("option", round.nombre); option.value = round.id; roundSelect.append(option);
            }
            roundSelect.value = state.round;
            roundSelect.addEventListener("change", event => { state.round = event.target.value; state.schedule = null; this._render(); });
            roundLabel.append(roundSelect); card.append(roundLabel);
          }
        }
        if (this._config.mostrar_horarios === true) {
          input("Desde", "start", "date"); input("Hasta", "end", "date");
          button("Consultar horarios", "schedule", !!state.selected && connected && Array.isArray(state.rounds) && (!state.rounds.length || !!state.round));
        }
      }
      if (Array.isArray(state.standings) && showDetails && state.tab === "clasificacion") {
        card.append(this._element("h3", "Clasificación del grupo actual"));
        if (!state.standings.length) card.append(this._element("p", "No hay clasificación disponible.", "muted"));
        else {
          const roundNav = fbmRankingRoundNav(
            (tag, text, cls) => this._element(tag, text, cls),
            state.standingsByRound, state.rankingRound ?? null,
            round => { state.rankingRound = round; this._render(); });
          if (roundNav) card.append(roundNav);
          const scroll = this._element("div", "", "fbm-table-scroll");
          const table = document.createElement("table"); table.className = "standings";
          const head = document.createElement("tr");
          for (const [title, numeric] of [["Pos.", true], ["Equipo", false], ["PJ", true], ["G", true], ["P", true], ["Pts", true]]) {
            const cell = this._element("th", title, numeric ? "num" : "");
            cell.scope = "col"; head.append(cell);
          }
          const thead = document.createElement("thead"); thead.append(head); table.append(thead);
          const body = document.createElement("tbody");
          for (const team of fbmRankingRoundRows(state.standingsByRound, state.rankingRound ?? null, state.standings)) {
            const row = document.createElement("tr");
            if (pinned?.id && team.id === pinned.id) {
              row.className = "fbm-current-team";
              row.setAttribute("aria-label", "Tu equipo: " + (team.equipo || ""));
            }
            for (const [field, numeric] of [["posicion",true], ["equipo",false], ["jugados",true],
                                            ["ganados",true], ["perdidos",true], ["puntos",true]]) {
              const cell = this._element("td", field === "posicion" ? "" : team[field] ?? "—", numeric ? "num" : "");
              if (field === "posicion") cell.append(fbmPositionContent(
                (tag, text, cls) => this._element(tag, text, cls), team));
              if (field === "equipo") cell.className = "fbm-standing-name";
              row.append(cell);
            }
            body.append(row);
          }
          table.append(body); scroll.append(table); card.append(scroll);
        }
      }
      if (this._config.mostrar_horarios === true && state.schedule && Array.isArray(state.schedule.partidos) && !showDetails && !fixed) {
        const visible = fixed ? state.schedule.partidos : this._experimentalMatches();
        card.append(this._element("h3", state.showGroup ? "Partidos del grupo" : "Partidos del equipo"));
        card.append(this._element("p", "La selección del equipo compara nombres; los homónimos pueden coincidir. FBM puede devolver fechas fuera del intervalo solicitado.", "muted"));
        const toggle = this._element("button", state.showGroup ? "Ver solo mi equipo" : "Ver todo el grupo");
        toggle.type = "button"; toggle.setAttribute("aria-pressed", String(state.showGroup));
        toggle.addEventListener("click", () => this._toggleExperimentalGroup()); card.append(toggle);
        card.append(this._element("p", `${visible.length} de ${state.schedule.partidos.length} partidos`, "muted"));
        if (!visible.length) card.append(this._element("p", "No hay partidos que coincidan con la selección.", "muted"));
        for (const match of visible) {
          const result = match.marcador ? `${match.marcador.local}–${match.marcador.visitante}` : (match.estado_oficial || "Resultado no disponible");
          const when = [match.fecha, match.hora].filter(Boolean).join(" ") || "Fecha pendiente";
          const row = this._element("div", "", "row");
          const details = this._element("div", `${match.local} – ${match.visitante}`, "teams");
          details.append(this._element("div", when, "muted"));
          row.append(details, this._element("span", result, "score"));
          card.append(row);
        }
      }
    }
    if (state.message) card.append(this._element("p", state.message, "muted"));
    const fixed = this._config.tipo_tarjeta === "equipo";
    if (!fixed && state.showTeamDetail) {
      const back = this._element("button", "Volver a la búsqueda", "fbm-action");
      back.type = "button"; back.disabled = state.busy;
      back.addEventListener("click", () => {
        state.showTeamDetail = false;
        this._render();
      });
      card.append(back);
    }
  }

  _render() {
    if (!this._config || this._competitionView) return;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = `
      ha-card{padding:16px;line-height:1.5}
      h2{font-size:1.15rem;margin:0 0 4px}
      h3{font-size:1rem;margin:16px 0 8px}
      .muted{opacity:.7;font-size:.87rem}
      .row{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--divider-color,#ddd)}
      .row:last-child{border-bottom:0}
      .teams{min-width:0;overflow-wrap:anywhere}
      .score{white-space:nowrap;font-weight:700}
      .standings{width:100%;border-collapse:collapse;font-size:.9rem}
      ha-card>button{display:block;margin:12px 0;padding:10px 16px;border:1px solid var(--divider-color,#ddd);border-radius:10px;background:var(--primary-color,#1976d2);color:var(--text-primary-color,#fff);cursor:pointer;font:inherit;font-weight:600}
      ha-card>button:disabled{opacity:.48;cursor:not-allowed}
      ha-card>label{display:flex;flex-direction:column;gap:6px;margin:14px 0;font-size:.9rem;font-weight:600}
      ha-card>label input,ha-card>label select{width:100%;min-width:0;box-sizing:border-box;min-height:42px;padding:8px 10px;border:1px solid var(--divider-color,#bbb);border-radius:9px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#222);font:inherit}
      ha-card>p.muted{margin:8px 0 14px}
      .standings{display:block;overflow-x:auto}
      .standings th,.standings td{text-align:left;padding:9px 8px;border-bottom:1px solid var(--divider-color,#ddd)}
      .standings tbody tr:nth-child(even){background:var(--secondary-background-color,transparent)}
      .standings td.num,.standings th.num{text-align:right}
      .team-header{display:flex;align-items:center;gap:12px;margin:8px 0}
      .team-header h3{margin:0}
      .team-logo,.team-logo-placeholder{width:52px;height:52px;flex-shrink:0;object-fit:contain;border-radius:12px;background:var(--secondary-background-color,#eee)}
      .team-logo-placeholder{display:flex;align-items:center;justify-content:center;font-size:1.65rem}
      .fbm-tabs{display:flex;gap:4px;overflow-x:auto;margin:12px 0;max-width:100%}
      ha-card .fbm-tab{flex:1 0 auto;padding:8px 10px;border:0;border-radius:9px;background:var(--secondary-background-color,#eee);color:var(--primary-text-color,#222);cursor:pointer;font:inherit}
      ha-card .fbm-tab[aria-pressed="true"]{background:var(--primary-color,#1976d2);color:var(--text-primary-color,#fff);font-weight:700}
      :host{display:block;min-width:0}
      ha-card{box-sizing:border-box;min-width:0}
      ha-card button{font:inherit}
      .fbm-section-subtitle{margin:8px 0 12px;color:var(--secondary-text-color,#6b7280);font-size:.85rem;font-weight:600}
      .fbm-table-scroll{width:100%;max-width:100%;overflow-x:auto;border:1px solid var(--divider-color,#ddd);border-radius:12px;margin:10px 0}
      .fbm-table-scroll .standings{display:table;width:100%;min-width:340px;margin:0}
      .fbm-table-scroll .standings th{font-size:.74rem;text-transform:uppercase;letter-spacing:.025em;color:var(--secondary-text-color,#666);background:var(--secondary-background-color,#f6f6f6)}
      .fbm-table-scroll .standings td{font-variant-numeric:tabular-nums;font-size:.82rem}
      .fbm-table-scroll .standings td:first-child{font-weight:700;color:var(--primary-color,#1976d2)}
      .fbm-standing-name{font-weight:600;line-height:1.35;min-width:145px;overflow-wrap:anywhere}
      ${FBM_TEAM_CONTENT_STYLES}
      .fbm-match-controls{display:flex;flex-wrap:wrap;align-items:end;gap:8px;margin:10px 0}
      .fbm-match-controls label{display:flex;flex:1 1 125px;flex-direction:column;gap:4px;font-size:.75rem;color:var(--secondary-text-color,#666)}
      .fbm-match-controls input{width:100%;box-sizing:border-box;min-height:36px;border:1px solid var(--divider-color,#ddd);border-radius:8px;padding:5px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#222)}
      .fbm-match-controls button{align-self:end}

    `;
    const card = document.createElement("ha-card");
    if (this._config.modo_experimental === true) {
      this._renderExperimental(card);
      fbmTranslateTree(card, fbmLanguage(this._config, this._hass));
      fbmTranslateTree(card, fbmLanguage(this._config, this._hass));
      this.shadowRoot.replaceChildren(style, card);
      return;
    }
    const title = this._element("h2", this._config.title || "🏀 FBM Card");
    const selected = this._selectedTeam();
    const team = this._element("div", selected?.nombre || this._config.equipo || "Sin equipo seleccionado", "muted");
    card.append(title, team);
    if (selected && this._favoriteKey()) {
      const favorite = document.createElement("button");
      const active = this._favorites().includes(selected.entidad_datos);
      favorite.textContent = active ? "★ Quitar de favoritos" : "☆ Añadir a favoritos";
      favorite.type = "button";
      favorite.setAttribute("aria-pressed", String(active));
      favorite.addEventListener("click", () => this._toggleFavorite(selected.entidad_datos));
      card.append(favorite);
    }
    const teams = this._teams();
    if (!teams.length && this._config?.descubrir_entidades !== true) {
      const official = this._availableOfficialEntities();
      if (official.length) {
        const notice = this._element("p", "Hay entidades FBM disponibles en Home Assistant. Añádelas a la configuración de la tarjeta para seguir tus equipos.", "muted");
        card.append(notice);
        for (const entry of official.slice(0, 10)) card.append(this._element("div", entry.nombre + " (" + entry.entidad_datos + ")", "muted"));
      }
    }
    if (teams.length > 1 || (this._config?.descubrir_entidades === true && teams.length === 1)) {
      const label = this._element("label", "Seleccionar equipo: ", "muted");
      const select = document.createElement("select");
      select.setAttribute("aria-label", "Seleccionar equipo");
      const favorites = this._favorites();
      for (const entry of [...teams].sort((a, b) => Number(favorites.includes(b.entidad_datos)) - Number(favorites.includes(a.entidad_datos)))) {
        const option = document.createElement("option");
        option.value = entry.entidad_datos;
        option.textContent = (favorites.includes(entry.entidad_datos) ? "★ " : "") + entry.nombre;
        select.append(option);
      }
      select.value = selected?.entidad_datos || "";
      select.addEventListener("change", () => this._selectTeam(select.value));
      label.append(select);
      card.append(label);
    }
    if (this._config.url_oficial) {
      try {
        const url = new URL(String(this._config.url_oficial));
        if (url.protocol === "https:" && (url.hostname === "fbm.es" || url.hostname.endsWith(".fbm.es"))) {
          const link = document.createElement("a");
          link.href = url.href;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = "Consultar ficha oficial en FBM";
          card.append(link);
        }
      } catch (_) { /* URL no válida: no mostrar enlace */ }
    }
    const result = this._data();
    if (result.error) {
      card.append(this._element("p", result.error, "muted"));
    } else {
      const matches = result.data.partidos.slice(0, 12);
      card.append(this._element("h3", "Partidos"));
      if (!matches.length) card.append(this._element("p", "No hay partidos disponibles.", "muted"));
      for (const match of matches) {
        const row = this._element("div", "", "row");
        const teams = this._element("div", [match.local, match.visitante].filter(Boolean).join(" – "), "teams");
        const score = this._element("span", match.resultado || match.fecha || "Pendiente", "score");
        row.append(teams, score);
        card.append(row);
      }
      card.append(this._element("h3", "Clasificación"));
      const table = document.createElement("table");
      table.className = "standings";
      const thead = document.createElement("thead");
      const head = document.createElement("tr");
      for (const col of ["Pos.", "Equipo", "PJ", "Pts"]) {
        const th = this._element("th", col);
        if (col !== "Equipo") th.className = "num";
        head.append(th);
      }
      thead.append(head);
      table.append(thead);
      const tbody = document.createElement("tbody");
      for (const item of result.data.clasificacion.slice(0, 30)) {
        const tr = document.createElement("tr");
        for (const [key, numeric] of [["posicion",true],["equipo",false],["jugados",true],["puntos",true]]) {
          const td = this._element("td", key === "posicion" ? "" : item[key] ?? "—");
          if (key === "posicion") td.append(fbmPositionContent(
            (tag, text, cls) => this._element(tag, text, cls), item));
          if (numeric) td.className = "num";
          tr.append(td);
        }
        tbody.append(tr);
      }
      table.append(tbody);
      const scroll=this._el("div",undefined,"fbm-table-scroll");scroll.append(table);card.append(scroll);
      if (result.data.actualizado) card.append(this._element("p", "Actualizado: " + result.data.actualizado, "muted"));
    }
    fbmTranslateTree(card, fbmLanguage(this._config, this._hass));
    this.shadowRoot.replaceChildren(style, card);
  }
}
// Independent league card: the HA sensor is the read-only source for group results.
// Individual player rosters are fetched only on explicit team selection, from
// an admin-only local SQLite archive endpoint, never from the remote FBM API.
class FBMCompetitionCard extends HTMLElement {
  static getConfigElement() { return document.createElement("fbm-competition-card-editor"); }

  setConfig(config) {
    if (!config || typeof config !== "object") throw new Error("Configuración inválida");
    this._config = { title: "Competición FBM", entity: "sensor.competiciones",
      group_index: 0, ...config };
    if (typeof this._config.entity !== "string" ||
        !this._config.entity.startsWith("sensor."))
      throw new Error("Selecciona un sensor de competiciones FBM");
    if (!Number.isInteger(this._config.group_index) ||
        this._config.group_index < 0 || this._config.group_index > 49)
      throw new Error("Índice de competición inválido");
    this._competitionTab = this._config.initial_tab === "upcoming" ? "upcoming" : "ranking";
    this._agendaRound = null;
    this._agendaCrests = null;
    this._upcomingTeam = "";
    this._groupIndex = this._config.group_index;
    this._selectedGroup = null;
    this._pickerFocused = this._pickerRefreshPending = false;
    this._teamRequest = this._playerRequest = null;
    this._teamId = null; this._roster = null; this._matches = null;
    this._matchView = "jornadas"; this._matchRound = "all";
    this._playerId = null; this._playerStats = null; this._playerError = "";
    this._error = "";
    this._render();
  }
  set hass(hass) {
    const entity = this._config?.entity;
    const before = this._hass?.states?.[entity]?.attributes?.groups;
    this._hass = hass;
    const after = hass?.states?.[entity]?.attributes?.groups;
    if (before === after || JSON.stringify(before) === JSON.stringify(after)) return;
    if (this._pickerFocused) this._pickerRefreshPending = true;
    else this._render();
  }
  getCardSize() { return 5; }
  static getStubConfig() {
    return { type: "custom:fbm-competition-card", entity: "sensor.competiciones" };
  }
  _el(tag, value, className) {
    const el = document.createElement(tag);
    if (value !== undefined) el.textContent = String(value);
    if (className) el.className = className;
    return el;
  }
  _element(tag, value, className) { return this._el(tag, value, className); }
  _officialLogoUrl(value) { return this._verifiedCrest(value); }
  _apkCrestUrl(value) {
    return this._verifiedCrest(value) || FBMCard.prototype._apkCrestUrl(value);
  }

  _crestForTeam(team) {
    return this._fixtureCrests && Object.hasOwn(this._fixtureCrests, team.equipo)
      ? this._fixtureCrests[team.equipo] : this._verifiedCrest(team.escudo);
  }

  _verifiedCrest(value) {
    if (typeof value !== "string" || value.length > 4096) return "";
    try {
      const url=new URL(value);
      if (url.protocol !== "https:" || url.username || url.password ||
          url.port || url.hash) return "";
      const host=url.hostname.toLowerCase();
      if (host==="appaficionfbm.gesdeportiva.es") {
        if (url.pathname.toLowerCase()!=="/imagenes.ashx") return "";
        const params=url.searchParams;
        const id=params.get("id");
        if (params.size!==2 || params.get("tipo")!=="escudo" ||
            !FBMCard.prototype._apkCrestUrl(id)) return "";
        return url.href;
      }
      if ((host==="fbm.es" || host==="www.fbm.es") &&
          !url.search && /\.(?:png|jpe?g|webp)$/i.test(url.pathname)) return url.href;
    } catch (_) {}
    return "";
  }
  _group() {
    const sensor = this._hass?.states?.[this._config?.entity];
    const groups = Array.isArray(sensor?.attributes?.groups) ? sensor.attributes.groups : [];
    const selected = groups.findIndex(group => this._groupKey(group) === this._selectedGroup);
    const index = selected >= 0 ? selected : (groups[this._groupIndex] ? this._groupIndex : 0);
    return { groups, index, group: groups[index] || null };
  }

  _groupKey(group) {
    return JSON.stringify([group.season_id, group.phase_id, group.group_id]);
  }

  _groupLabel(group) {
    return group.competition_name || group.team_name || group.group_name || "Competición FBM";
  }
  _teamButton(team, archivedCrest) {
    const button = this._el("button", undefined, "team");
    button.type = "button";
    const crest = this._verifiedCrest(team.escudo) || archivedCrest;
    if (crest) {
      const img = this._el("img");
      img.src = crest; img.alt = ""; img.className = "crest"; img.loading = "lazy";
      img.addEventListener("error", () => img.remove(), { once: true });
      button.append(img);
    }
    button.append(this._el("span", team.equipo));
    button.disabled = !team.id;
    button.addEventListener("click", () => { void this._openTeam(team); });
    return button;
  }

  _rankingTable(ranking, byRound, followedName) {
    const selected = this._rankingRound ?? null;
    const rows = fbmRankingRoundRows(byRound, selected, ranking)
      .map(row => ({...ranking.find(item => item.equipo === row.equipo), ...row}));
    const table = this._el("table"), head = this._el("tr");
    for (const [name, numeric] of [["Pos.", true], ["Equipo", false], ["PJ", true], ["G", true], ["P", true], ["Pts", true]]) {
      const th = this._el("th", name, numeric ? "num" : "");
      th.scope = "col"; head.append(th);
    }
    const thead = this._el("thead"), tbody = this._el("tbody");
    thead.append(head); table.append(thead, tbody);
    for (const team of rows) {
      const row = this._el("tr"), name = this._el("td");
      if (followedName && fbmCrestKey(team.equipo) === fbmCrestKey(followedName)) {
        row.className = "fbm-current-team";
        row.setAttribute("aria-label", "Tu equipo: " + (team.equipo || ""));
      }
      name.append(this._teamButton(team));
      const position = this._el("td", "", "num");
      position.append(fbmPositionContent(
        (tag, text, cls) => this._el(tag, text, cls), team));
      row.append(position, name,
        this._el("td", team.jugados ?? "", "num"), this._el("td", team.ganados ?? "", "num"),
        this._el("td", team.perdidos ?? "", "num"), this._el("td", team.puntos ?? "", "num"));
      tbody.append(row);
    }
    const nav = fbmRankingRoundNav(
      (tag, text, cls) => this._el(tag, text, cls),
      byRound, selected,
      round => { this._rankingRound = round; this._render(); });
    if (!nav) return table;
    const wrap = this._el("div");
    wrap.append(nav, table);
    return wrap;
  }

  async _openTeam(team) {
    if (!team || typeof team.id !== "string" || !team.id ||
        typeof team.equipo !== "string") return;
    if (this._teamId === team.id) return;
    this._competitionTab = "ranking";
    this._playerRequest = null;
    this._photoRequest = null;
    this._fixtureCrests = null;
    this._detailTab = "partidos";
    this._teamId = team.id; this._roster = null; this._matches = null;
    this._matchView = "jornadas"; this._matchRound = "all";
    this._playerId = null; this._playerStats = null; this._playerError = "";
    this._error = "";
    this._render();
    const { group } = this._group();
    if (!group || !this._hass?.callWS) return;
    const teamId = team.id;
    const request = this._teamRequest = {};
    try {
      const entries = await this._hass.callWS({type:"fbm/client/entries"});
      if (!Array.isArray(entries?.entries) || entries.entries.length !== 1)
        throw new Error("No se ha encontrado una integración FBM única");
      const data = await this._hass.callWS({
        type:"fbm/competition/team_roster", entry_id:entries.entries[0],
        season_id:group.season_id, phase_id:group.phase_id,
        group_id:group.group_id, equipo:teamId
      });
      if (this._teamRequest !== request) return;
      if (!Array.isArray(data?.jugadores)) throw new Error("Plantilla no disponible");
      this._entryId = entries.entries[0];
      this._roster = data.jugadores;
      this._matches = Array.isArray(data.partidos) ? data.partidos : [];
      this._fixtureCrests = data.escudos;
      if (this._detailTab === "jugadores") void this._loadPlayerPhotos();
      void this._loadFixtureCrests(request, group);
    } catch (_) {
      if (this._teamRequest === request)
        this._error = "No se ha podido leer la plantilla archivada; no se hará una descarga adicional.";
    }
    this._render();
  }
  async _loadFixtureCrests(request, group) {
    const ranking = Array.isArray(group.ranking) ? group.ranking : [];
    const known = new Map(ranking.map(team => [team.equipo, this._verifiedCrest(team.escudo)]));
    const names = new Set(this._matches.flatMap(match => [match.local, match.visitante]).filter(Boolean));
    if (![...names].some(name => !known.get(name) && !Object.hasOwn(this._fixtureCrests || {}, name))) return;
    const range = fbmFixtureCrestRange(this._matches);
    if (!range) return;
    try {
      const data = await this._hass.callWS({
        type: "fbm/team/schedule", entry_id: this._entryId, equipo: this._teamId, ...range
      });
      if (this._teamRequest !== request || !Array.isArray(data?.partidos)) return;
      const crests = Object.assign(Object.create(null), this._fixtureCrests);
      for (const match of data.partidos) {
        for (const side of ["local", "visitante"]) {
          const officialName = match[side];
          const name = typeof officialName === "string" && [...names].find(candidate =>
            candidate.trim().toUpperCase() === officialName.trim().toUpperCase());
          if (!name || Object.hasOwn(crests, name)) continue;
          const image = match["img_" + side] || this._apkCrestUrl(match["escudo_" + side]);
          if (image) crests[name] = image;
        }
      }
      this._fixtureCrests = crests;
      this._render();
    } catch (_) { /* Archived matches remain available when FBM is offline. */ }
  }

  async _loadPlayerPhotos() {
    if (!this._roster || !this._entryId || !this._teamId || this._photoRequest) return;
    const request = this._photoRequest = this._teamRequest;
    try {
      const data = await this._hass.callWS({
        type: "fbm/team/players", entry_id: this._entryId, equipo: this._teamId
      });
      if (this._teamRequest !== request || !Array.isArray(data?.jugadores)) return;
      const live = new Map(data.jugadores.map(player => [player.id, player]));
      this._roster = this._roster.length ? this._roster.map(player => {
        const photo = live.get(player.id)?.foto;
        return photo ? { ...player, foto: photo } : player;
      }) : data.jugadores;
      this._render();
    } catch (_) {
      if (this._teamRequest === request) this._photoRequest = null;
    }
  }

  async _openPlayer(player) {
    if (!player || typeof player.id !== "string" || !player.id ||
        !Array.isArray(this._roster) || !this._roster.some(p => p.id === player.id))
      return;
    const {group} = this._group();
    if (!group || !this._teamId || !this._hass?.callWS) return;
    const teamId = this._teamId, playerId = player.id;
    const request = this._playerRequest = {};
    this._playerId = playerId; this._playerStats = null; this._playerError = "";
    this._render();
    try {
      if (!this._entryId) throw Error("Missing integration");
      const data = await this._hass.callWS({
        type:"fbm/competition/team_player_stats", entry_id:this._entryId,
        season_id:group.season_id, phase_id:group.phase_id,
        group_id:group.group_id, equipo:teamId, jugador:playerId
      });
      if (this._playerRequest !== request || this._teamId !== teamId ||
          this._playerId !== playerId) return;
      this._playerStats = data?.estadisticas || {};
    } catch (_) {
      if (this._playerRequest === request && this._teamId === teamId &&
          this._playerId === playerId)
        this._playerError = "No se pudieron leer las estadísticas archivadas.";
    }
    this._render();
  }
  async _loadCompetitionCrests(teamId, key, fixtures, ranking) {
    if (!teamId || !this._hass?.callWS || this._agendaCrests?.key === key) return;
    const state = this._agendaCrests = {key, images: new Map()};
    try {
      const {entries} = await this._hass.callWS({type: "fbm/client/entries"});
      if (this._agendaCrests !== state || entries?.length !== 1) return;
      const data = await this._hass.callWS({
        type: "fbm/competition/team_snapshot", entry_id: entries[0], equipo: teamId
      });
      if (this._agendaCrests !== state) return;
      for (const [name, value] of Object.entries(data.fixtures?.escudos || {})) {
        if (typeof value !== "string") continue;
        const inline = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(value);
        const crest = this._verifiedCrest(value) || (inline && value.length <= 90000 ? value : "");
        if (crest) state.images.set(fbmCrestKey(name), crest);
      }
      const missing = fixtures.some(match => [match.local, match.visitante].some(name => {
        const team = fbmCrestKey(name);
        return !state.images.has(team) && !this._verifiedCrest(ranking.get(team)?.escudo);
      }));
      const range = missing && fbmFixtureCrestRange(fixtures);
      if (range) {
        const live = await this._hass.callWS({
          type: "fbm/team/schedule", entry_id: entries[0], equipo: teamId, ...range
        });
        if (this._agendaCrests !== state) return;
        const found = Object.create(null);
        fbmAddFixtureCrests(this, found, live?.partidos || []);
        for (const [name, crest] of Object.entries(found)) {
          if (!state.images.has(name)) state.images.set(name, crest);
        }
      }
      if (state.images.size && !this._teamId) this._render();
    } catch (_) {
      // Keep the agenda usable when archived crests are unavailable.
    }
  }

  _competitionFixtureCrests(group, fixtures, ranking, view) {
    const key = JSON.stringify([this._groupKey(group), group.fixtures_at, view]);
    if (group.fixtures_at && fixtures.some(match =>
      [match.local, match.visitante].some(name =>
        !this._verifiedCrest(ranking.get(fbmCrestKey(name))?.escudo)))) {
      const anchor = [...ranking.values()].find(team => team.id);
      void this._loadCompetitionCrests(anchor?.id, key, fixtures, ranking);
    }
    return this._agendaCrests?.key === key ? Object.fromEntries(this._agendaCrests.images) : undefined;
  }

  _renderUpcoming(card, group) {
    const ranking = new Map((group.ranking || []).map(team => [fbmCrestKey(team.equipo), team]));
    const matches = new Map();
    for (const match of group.upcoming || []) matches.set(match.id, match);
    for (const match of group.past_fixtures || []) matches.set(match.id, {...match, played: true});
    if (!matches.size) {
      card.append(this._el("p", "No hay partidos archivados para esta competición.", "muted"));
      return;
    }
    const teams = new Set([...matches.values()].flatMap(match => [match.local, match.visitante]));
    const filter = this._el("select");
    filter.setAttribute("aria-label", "Filtrar por equipo");
    for (const name of ["", ...[...teams].sort((a, b) => a.localeCompare(b, "es"))]) {
      const option = this._el("option", name || "Todos los equipos");
      option.value = name;
      filter.append(option);
    }
    filter.value = this._upcomingTeam;
    filter.addEventListener("change", () => {
      this._upcomingTeam = filter.value;
      this._agendaRound = null;
      this._render();
    });
    card.append(filter);
    const ordered = [...matches.values()].sort((a, b) =>
      a.fecha.localeCompare(b.fecha) || (a.hora || "24:00").localeCompare(b.hora || "24:00"));
    const rounds = new Map();
    let nextRound = null;
    for (const match of ordered) {
      if (this._upcomingTeam && ![match.local, match.visitante].includes(this._upcomingTeam)) continue;
      const key = match.jornada == null ? "date:" + match.fecha : "round:" + match.jornada;
      if (!rounds.has(key)) rounds.set(key, []);
      rounds.get(key).push(match);
      if (!match.played && nextRound == null) nextRound = key;
    }
    const entries = [...rounds.keys()];
    if (entries.every(key => Number.isInteger(rounds.get(key)[0].jornada))) {
      entries.sort((a, b) => rounds.get(a)[0].jornada - rounds.get(b)[0].jornada);
    }
    if (!entries.length) return;
    const selected = rounds.has(this._agendaRound) ? this._agendaRound : nextRound || entries.at(-1);
    const active = entries.indexOf(selected);
    const fixtures = rounds.get(selected);
    const navigation = this._el("div", undefined, "agenda-navigation");
    const move = (step, arrow, title) => {
      const button = this._el("button", arrow);
      button.type = "button";
      button.setAttribute("aria-label", title);
      button.disabled = entries[active + step] == null;
      button.addEventListener("click", () => {
        this._agendaRound = entries[active + step];
        this._render();
      });
      return button;
    };
    const round = fixtures[0].jornada;
    navigation.append(move(-1, "‹", "Jornada anterior"),
      this._el("strong", round == null ? "Partidos" : "Jornada " + round),
      move(1, "›", "Jornada siguiente"));
    card.append(navigation);
    const images = this._competitionFixtureCrests(group, fixtures, ranking, "upcoming");
    const days = new Map();
    for (const match of fixtures) {
      if (!days.has(match.fecha)) days.set(match.fecha, []);
      days.get(match.fecha).push(match);
    }
    for (const [day, games] of days) {
      const date = new Date(day + "T12:00:00");
      card.append(this._el("h4", date.toLocaleDateString("es-ES",
        {weekday: "long", day: "numeric", month: "long"})));
      renderFBMFixtures(this, card, games, name => ranking.get(fbmCrestKey(name)), images, {agenda: true});
    }
  }

  _render() {
    if (this._pickerFocused) {
      this._pickerRefreshPending = true;
      return;
    }
    if (!this._config || typeof document === "undefined") return;
    if (!this.shadowRoot) this.attachShadow({mode:"open"});
    const style = this._el("style");
    style.textContent = `
      :host{display:block;min-width:0}
      ha-card{padding:16px;line-height:1.5;box-sizing:border-box;min-width:0;overflow:hidden}
      h2{font-size:1.15rem;margin:0 0 4px;font-weight:700}
      h3{font-size:1rem;margin:16px 0 8px}
      h4{font-size:.9rem;margin:12px 0 6px}
      .muted{color:var(--secondary-text-color,#777);font-size:.87rem;margin:8px 0 12px}
      .back{display:inline-flex;align-items:center;margin:12px 0;padding:8px 12px;border:1px solid var(--divider-color,#ddd);border-radius:9px;background:var(--secondary-background-color,#eee);color:var(--primary-text-color,#222);font-weight:600}
      button{font:inherit;cursor:pointer;border:0;background:transparent;color:var(--primary-text-color,#222);text-align:left}
      button:focus-visible,select:focus-visible{outline:2px solid var(--primary-color,#1976d2);outline-offset:2px}
      button:disabled{opacity:.55;cursor:default}
      table{width:100%;border-collapse:collapse;font-size:.82rem;min-width:340px}
      th,td{padding:9px 8px;border-bottom:1px solid var(--divider-color,#ddd);text-align:left}
      th{font-size:.74rem;text-transform:uppercase;letter-spacing:.025em;color:var(--secondary-text-color,#666);background:var(--secondary-background-color,#f6f6f6)}
      th.num,td.num{text-align:right;font-variant-numeric:tabular-nums}
      tbody tr:nth-child(even){background:var(--secondary-background-color,transparent)}
      td:first-child{font-weight:700;color:var(--primary-color,#1976d2)}
      .fbm-table-scroll{width:100%;max-width:100%;overflow-x:auto;border:1px solid var(--divider-color,#ddd);border-radius:12px;margin:10px 0}
      .team{display:inline-flex;align-items:center;gap:8px;min-width:0;font-weight:600;line-height:1.35;overflow-wrap:anywhere}
      .team:hover{color:var(--primary-color,#1976d2)}
      .crest{width:30px;height:30px;flex:0 0 30px;object-fit:contain;border-radius:8px}
      .team-header{display:flex;align-items:center;gap:12px;margin:10px 0}
      .team-header h3{margin:0}
      .team-logo,.team-logo-placeholder{width:52px;height:52px;flex:0 0 52px;object-fit:contain;border-radius:12px;background:var(--secondary-background-color,#eee)}
      .team-logo-placeholder{display:flex;align-items:center;justify-content:center;font-size:1.65rem}
      .fixture-group{margin-top:12px}
      .agenda-navigation{display:flex;align-items:center;justify-content:space-between;gap:8px}
      .agenda-navigation button{min-width:44px;min-height:44px;text-align:center;font-size:1.5rem}
      .upcoming-match{padding:8px 0;border-bottom:1px solid var(--divider-color,#ddd)}
      .upcoming-match .muted{margin:4px 0 0}
      .tabs{display:flex;gap:4px;overflow-x:auto;margin:12px 0;max-width:100%}
      .tabs button{flex:1 0 auto;padding:8px 10px;border:0;border-radius:9px;background:var(--secondary-background-color,#eee);color:var(--primary-text-color,#222)}
      .tabs button[aria-pressed="true"]{background:var(--primary-color,#1976d2);color:var(--text-primary-color,#fff);font-weight:700}
      ${FBM_TEAM_CONTENT_STYLES}
      select{width:100%;min-width:0;box-sizing:border-box;min-height:42px;padding:8px 10px;margin:10px 0 12px;border:1px solid var(--divider-color,#bbb);border-radius:9px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#222);font:inherit}
    `;
    const card = this._el("ha-card");
    card.append(this._el("h2", this._config.title));
    const {groups,group,index} = this._group();
    if (!group) {
      card.append(this._el("p", "No hay competiciones archivadas disponibles.", "muted"));
      fbmTranslateTree(card, fbmLanguage(this._config, this._hass));
    this.shadowRoot.replaceChildren(style,card);
      return;
    }
    const upcoming = this._competitionTab === "upcoming";
    if (groups.length > 1) {
      const select = this._el("select");
      select.setAttribute("aria-label", "Cambiar competición");
      select.addEventListener("focus", () => { this._pickerFocused = true; });
      select.addEventListener("blur", () => {
        this._pickerFocused = false;
        if (this._pickerRefreshPending) {
          this._pickerRefreshPending = false;
          this._render();
        }
      });
      for (let i=0;i<groups.length;i++) {
        const option = this._el("option", [...new Set([this._groupLabel(groups[i]), groups[i].group_name, groups[i].season_id].filter(Boolean))].join(" · "));
        option.value = String(i); select.append(option);
      }
      select.value = String(index);
      select.addEventListener("change", event => {
        this._pickerFocused = this._pickerRefreshPending = false;
        this._upcomingTeam = "";
        this._agendaRound = null;
        this._groupIndex = Number(event.target.value);
        this._selectedGroup = this._groupKey(groups[this._groupIndex]);
        this._teamRequest = this._playerRequest = null;
        this._teamId = null; this._roster = null; this._matches = null;
        this._playerId = null; this._playerStats = null; this._error = "";
        this._render();
      });
      card.append(select);
    }
    const tabs = this._el("div", undefined, "tabs");
    for (const [key, title] of [["ranking", "Clasificación"], ["upcoming", "Próximos partidos"]]) {
      const button = this._el("button", title);
      button.type = "button";
      button.setAttribute("aria-pressed", String(this._competitionTab === key));
      button.addEventListener("click", () => {
        this._competitionTab = key;
        this._agendaRound = null;
        this._teamRequest = this._playerRequest = null;
        this._teamId = null;
        this._render();
      });
      tabs.append(button);
    }
    card.append(tabs);
    if (upcoming) {
      this._renderUpcoming(card, group);
      fbmTranslateTree(card, fbmLanguage(this._config, this._hass));
      this.shadowRoot.replaceChildren(style, card);
      return;
    }
    card.append(this._el("h3", this._groupLabel(group)));
    const ranking = Array.isArray(group.ranking) ? group.ranking : [];
    const team = ranking.find(item => item.id === this._teamId);
    if (this._teamId && team) {
      const back = this._el("button", "‹ Volver a la competición", "back");
      back.addEventListener("click", () => {
        this._teamRequest = this._playerRequest = null;
        this._teamId = null; this._roster = null; this._error = "";
        this._render();
      });
      const header=this._el("div",undefined,"team-header");
      const crest=this._crestForTeam(team);
      if (crest) {
        const img=this._el("img");img.src=crest;img.alt="Escudo de "+team.equipo;
        img.className="team-logo";img.loading="lazy";
        img.addEventListener("error",()=>img.replaceWith(this._el("span","🏀","team-logo-placeholder")),{once:true});
        header.append(img);
      } else header.append(this._el("span","🏀","team-logo-placeholder"));
      header.append(this._el("h3",team.equipo));
      card.append(back,header);
      const tabs = this._el("div", undefined, "tabs");
      for (const [name, label] of [["partidos", "Partidos"], ["clasificacion", "Clasificación"], ["jugadores", "Jugadores"]]) {
        const button = this._el("button", label);
        button.type = "button";
        button.setAttribute("aria-pressed", String(this._detailTab === name));
        button.addEventListener("click", () => {
          this._detailTab = name; this._render();
          if (name === "jugadores") void this._loadPlayerPhotos();
        });
        tabs.append(button);
      }
      card.append(tabs);
      if (this._detailTab === "clasificacion") {
        card.append(this._rankingTable(ranking, group.ranking_by_round,
          group.followed_team || group.team_name));
      } else if (this._detailTab === "partidos") {
        if (!this._matches) card.append(this._el("p", this._error || "Consultando el calendario archivado…", "muted"));
        else if (!this._matches.length) card.append(this._el("p", "No hay partidos archivados identificados para este equipo.", "muted"));
        else {
          renderFBMTeamForm(this, card, this._matches, team.equipo);
          const rounds = [...new Set(this._matches.map(m => m.jornada)
            .filter(v => (typeof v === "number" && Number.isInteger(v)) ||
                         (typeof v === "string" && v.trim())))].map(String);
          rounds.sort((x,y) => x.localeCompare(y,"es",{numeric:true}));
          if (rounds.length) {
            const tabs=this._el("div",undefined,"tabs");
            for (const [view,label] of [["jornadas","Jornadas"],["fases","Fase completa"]]) {
              const btn=this._el("button",label);
              btn.setAttribute("aria-pressed",String(this._matchView===view));
              btn.addEventListener("click",()=>{this._matchView=view;this._render();});
              tabs.append(btn);
            }
            card.append(tabs);
          }
          if (this._matchView === "jornadas" && rounds.length) {
            const select=this._el("select");
            const all=this._el("option","Todas las jornadas");all.value="all";select.append(all);
            for (const round of rounds) {
              const option=this._el("option","Jornada "+round);
              option.value=round;select.append(option);
            }
            select.value=this._matchRound;
            select.addEventListener("change",event=>{
              this._matchRound=event.target.value;this._render();
            });
            card.append(select);
          }
          const matches=this._matchView==="jornadas" && this._matchRound!=="all"
            ? this._matches.filter(m=>String(m.jornada)===this._matchRound)
            : this._matches;
          renderFBMFixtures(this, card, matches, name => {
            if (typeof name !== "string") return null;
            const candidates = ranking.filter(item =>
              item.equipo?.trim().toLowerCase() === name.trim().toLowerCase());
            return candidates.length === 1 ? candidates[0] : null;
          }, this._fixtureCrests);
        }
      } else {
        if (this._error) card.append(this._el("p", this._error, "muted"));
        else if (!this._roster) card.append(this._el("p", "Consultando el archivo local…", "muted"));
        else if (!this._roster.length) card.append(this._el("p", "No hay plantilla archivada para este equipo.", "muted"));
        else {
          const active = this._roster.find(player => player.id === this._playerId);
          const pinned = { id: team.id, temporada: group.season_id };
          renderFBMRoster(this, card, this._roster, pinned, {
            entry: this._entryId, playerDetailTeamId: team.id, playerDetailPlayerId: active?.id,
            playerDetail: active, playerStatsTeamId: team.id, playerStatsPlayerId: active?.id,
            playerStatsEntryId: this._entryId, playerStats: this._playerStats,
            busy: !!this._playerRequest && !this._playerStats && !this._playerError
          }, id => {
            this._playerRequest = null;
            this._playerId = this._playerId === id ? null : id;
            this._playerStats = null;
            this._playerError = "";
            if (this._playerId) return this._openPlayer(this._roster.find(player => player.id === id));
            this._render();
          }, id => this._openPlayer(this._roster.find(player => player.id === id)));
          if (this._playerError) card.append(this._el("p", this._playerError, "muted"));
        }
      }
    } else {
      this._teamId = null;
      const summary = [group.season_id && "Temporada " + group.season_id, group.phase_name, group.group_name,
        ranking.length ? ranking.length + " equipos" : null,
        Number.isInteger(group.matches) ? group.matches + " partidos" : null];
      card.append(this._el("p", summary.filter(Boolean).join(" · "), "muted"));
      for (const [key, label] of [["current", "Jornada actual"], ["last_completed", "Última jornada disputada"], ["next", "Próxima jornada"]]) {
        const round = group.round_status?.[key];
        if (round != null) card.append(this._el("p", label + ": " + round, "muted"));
      }
      if (ranking.length) card.append(this._rankingTable(ranking, group.ranking_by_round,
          group.followed_team || group.team_name));
      else card.append(this._el("p", "Clasificación pendiente de sincronizar.", "muted"));
      if (group.standings_at) card.append(this._el("p","Clasificación archivada: "+group.standings_at,"muted"));
      const results = Array.isArray(group.recent_results) ? group.recent_results : [];
      if (results.length) {
        card.append(this._el("h4", "Últimos resultados"));
        const teams = new Map(ranking.map(team => [fbmCrestKey(team.equipo), team]));
        const images = this._competitionFixtureCrests(group, results, teams, "recent");
        renderFBMFixtures(this, card, results, name => teams.get(fbmCrestKey(name)), images, {recent: true});
      }
    }
    fbmTranslateTree(card, fbmLanguage(this._config, this._hass));
    this.shadowRoot.replaceChildren(style,card);
  }
}
// Next matches of every followed team, ordered by kick-off. Data comes
// from the competitions sensor: each followed group carries its
// next_match (same backend data as the next-match sensors/calendars),
// so no extra FBM downloads. Groups without an upcoming match are
// skipped instead of breaking the card.
class FBMNextMatchesCard extends HTMLElement {
  setConfig(config) {
    if (!config || typeof config !== "object")
      throw new Error("Configuración inválida");
    this._config = { title: "Próximos partidos",
      entity: "sensor.competiciones", ...config };
    if (typeof this._config.entity !== "string" ||
        !this._config.entity.startsWith("sensor."))
      throw new Error("Selecciona un sensor de competiciones FBM");
    this._render();
  }
  set hass(hass) {
    const entity = this._config?.entity;
    const before = this._hass?.states?.[entity]?.attributes?.groups;
    this._hass = hass;
    if (this._detail) { this._detail.hass = hass; return; }
    const after = hass?.states?.[entity]?.attributes?.groups;
    if (before === after ||
        JSON.stringify(before) === JSON.stringify(after)) return;
    this._render();
  }
  getCardSize() { return 4; }
  _el(tag, value, className) {
    const el = document.createElement(tag);
    if (value !== undefined) el.textContent = String(value);
    if (className) el.className = className;
    return el;
  }
  _verifiedCrest(value) {
    return FBMCompetitionCard.prototype._verifiedCrest.call(this, value);
  }
  _apkCrestUrl(value) {
    return FBMCompetitionCard.prototype._apkCrestUrl.call(this, value);
  }
  _crest(match, side, group, name) {
    const verified = value => this._verifiedCrest(value);
    const inline = value => typeof value === "string" &&
      value.length <= 90000 &&
      /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(value)
      ? value : "";
    const apk = value => inline(value) ? "" : this._apkCrestUrl(value);
    const ranking = Array.isArray(group.ranking) ? group.ranking : [];
    const row = ranking.find(team =>
      fbmCrestKey(team.equipo) === fbmCrestKey(name));
    const archived = this._crests?.get(
      this._groupKey(group) + "|" + fbmCrestKey(name));
    const image = archived || verified(match["img_" + side]) ||
      inline(match["img_" + side]) || apk(match["escudo_" + side]) ||
      verified(row?.escudo) || apk(row?.escudo);
    return typeof image === "string" ? image : "";
  }
  _groupKey(group) {
    return JSON.stringify([group.season_id, group.phase_id, group.group_id]);
  }
  // Archived crests live in the fixtures payload, not in the sensor
  // (inline images are too bulky for state attributes). Load them per
  // group over the local websocket archive, exactly like the
  // competition agenda: when the archive has no crest for a side
  // (archives written before crest references were retained), fall
  // back to the anchor team's schedule, whose img_/escudo_ fields
  // carry the crest image or its official identifier.
  async _loadCrests(groups) {
    if (!this._hass?.callWS) return;
    const wanted = groups.filter(group => group.next_match &&
      !this._crestGroups?.has(this._groupKey(group)));
    if (!wanted.length) return;
    this._crestGroups = this._crestGroups || new Set();
    for (const group of wanted) this._crestGroups.add(this._groupKey(group));
    try {
      const {entries} = await this._hass.callWS({type: "fbm/client/entries"});
      if (entries?.length !== 1) return;
      let changed = false;
      for (const group of wanted) {
        const ranking = Array.isArray(group.ranking) ? group.ranking : [];
        const anchor = ranking.find(team => team.id &&
          fbmCrestKey(team.equipo) ===
            fbmCrestKey(group.followed_team || group.team_name)) ||
          ranking.find(team => team.id);
        if (!anchor) continue;
        const data = await this._hass.callWS({
          type: "fbm/competition/team_snapshot",
          entry_id: entries[0], equipo: anchor.id});
        for (const [name, value] of
             Object.entries(data.fixtures?.escudos || {})) {
          if (typeof value !== "string") continue;
          const inline = value.length <= 90000 &&
            /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/
              .test(value);
          const crest = this._verifiedCrest(value) || (inline ? value : "");
          if (!crest) continue;
          this._crests = this._crests || new Map();
          this._crests.set(
            this._groupKey(group) + "|" + fbmCrestKey(name), crest);
          changed = true;
        }
        const match = group.next_match;
        const missing = ["local", "visitante"].some(side =>
          !this._crest(match, side, group, match[side]));
        const start = typeof match.start === "string"
          ? match.start.slice(0, 10) : "";
        if (missing && /^\d{4}-\d{2}-\d{2}$/.test(start)) {
          const day = 86400000;
          const from = new Date(Date.parse(start) - day)
            .toISOString().slice(0, 10);
          const to = new Date(Date.parse(start) + day)
            .toISOString().slice(0, 10);
          const live = await this._hass.callWS({
            type: "fbm/team/schedule", entry_id: entries[0],
            equipo: anchor.id, desde: from, hasta: to});
          const found = Object.create(null);
          fbmAddFixtureCrests(this, found, live?.partidos || []);
          for (const [name, crest] of Object.entries(found)) {
            const key = this._groupKey(group) + "|" + name;
            this._crests = this._crests || new Map();
            if (!this._crests.has(key)) {
              this._crests.set(key, crest);
              changed = true;
            }
          }
        }
      }
      if (changed && !this._detail) this._render();
    } catch (_) {
      // Matches stay readable without crests when the archive is away.
    }
  }
  _openTeamDetail(group, team) {
    const groups = this._hass?.states?.[this._config.entity]
      ?.attributes?.groups || [];
    const index = Math.max(0, groups.indexOf(group));
    const view = document.createElement("fbm-competition-card");
    view.setConfig({title: group.competition_name || this._config.title,
      entity: this._config.entity, group_index: index,
      idioma: this._config.idioma});
    view.hass = this._hass;
    view._selectedGroup = view._groupKey(group);
    view._groupIndex = index;
    this._detail = view;
    this._render();
    void view._openTeam(team);
  }
  _when(match, language) {
    const start = typeof match.start === "string"
      ? new Date(match.start) : null;
    if (!start || Number.isNaN(start.getTime())) return "Fecha pendiente";
    // FBM fixtures are Madrid local time; format in that zone so the
    // card shows the official kick-off wherever the browser is.
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Madrid", day: "2-digit", month: "2-digit",
      year: "numeric", hour: "2-digit", minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(start).map(part => [part.type, part.value]));
    const date = language === "en"
      ? `${parts.month}/${parts.day}/${parts.year}`
      : `${parts.day}/${parts.month}/${parts.year}`;
    return `${date} · ${parts.hour}:${parts.minute}`;
  }
  _side(match, group, side, followed) {
    const name = match[side] ||
      (side === "local" ? "Local sin indicar" : "Visitante sin indicar");
    const box = this._el("div", undefined,
      "fbm-fixture-side fbm-fixture-" + (side === "local" ? "local" : "away"));
    const crest = this._crest(match, side, group, name);
    if (crest) {
      const img = this._el("img");
      img.src = crest; img.alt = "Escudo de " + name;
      img.className = "fbm-fixture-logo"; img.loading = "lazy";
      img.addEventListener("error", () => img.remove(), { once: true });
      box.append(img);
    }
    const ranking = Array.isArray(group.ranking) ? group.ranking : [];
    const row = ranking.find(team => team.id &&
      fbmCrestKey(team.equipo) === fbmCrestKey(name));
    const label = this._el(row ? "button" : "span", name,
      "fbm-next-team" + (followed ? " fbm-next-followed" : ""));
    if (row) {
      label.type = "button";
      label.setAttribute("aria-label",
        "Ver estadísticas de " + name);
      label.addEventListener("click", () =>
        this._openTeamDetail(group, row));
    }
    box.append(label);
    return box;
  }
  _render() {
    if (!this._config) return;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const style = this._el("style");
    style.textContent = `
      :host{display:block;min-width:0}
      ha-card{padding:16px;line-height:1.5;box-sizing:border-box;min-width:0;overflow:hidden}
      h2{font-size:1.15rem;margin:0 0 4px;font-weight:700}
      .muted{color:var(--secondary-text-color,#777);font-size:.87rem;margin:8px 0 12px}
      .back{display:inline-flex;align-items:center;margin:0 0 12px;padding:8px 12px;border:1px solid var(--divider-color,#ddd);border-radius:9px;background:var(--secondary-background-color,#eee);color:var(--primary-text-color,#222);font-weight:600;cursor:pointer}
      .fbm-next-fixture{box-shadow:inset 4px 0 #f59e0b}
      .fbm-next-team{font:inherit;background:transparent;border:0;padding:0;color:inherit;cursor:pointer;text-align:left}
      .fbm-fixture-away .fbm-next-team{text-align:right}
      .fbm-next-team:hover{color:var(--primary-color,#1976d2)}
      .fbm-next-followed{font-weight:800;color:color-mix(in srgb,#f59e0b 55%,var(--primary-text-color,#222))}
      ${FBM_TEAM_CONTENT_STYLES}`;
    if (this._detail) {
      const wrap = this._el("div");
      const back = this._el("button", "‹ Volver a próximos partidos",
        "back");
      back.type = "button";
      back.addEventListener("click", () => {
        this._detail = null; this._render();
      });
      wrap.append(back, this._detail);
      const language = fbmLanguage(this._config, this._hass);
      fbmTranslateTree(wrap, language);
      this.shadowRoot.replaceChildren(style, wrap);
      return;
    }
    const card = this._el("ha-card");
    card.append(this._el("h2", this._config.title || "Próximos partidos"));
    const sensor = this._hass?.states?.[this._config.entity];
    const groups = Array.isArray(sensor?.attributes?.groups)
      ? sensor.attributes.groups : [];
    const language = fbmLanguage(this._config, this._hass);
    const upcoming = groups
      .filter(group => group && typeof group === "object" &&
        group.next_match && typeof group.next_match === "object")
      .sort((a, b) => String(a.next_match.start || "9999")
        .localeCompare(String(b.next_match.start || "9999")));
    void this._loadCrests(upcoming);
    if (!upcoming.length) {
      card.append(this._el("p", groups.length
        ? "No hay próximos partidos de los equipos seguidos."
        : "No hay competiciones archivadas disponibles.", "muted"));
    }
    const list = this._el("div", undefined, "fbm-fixture-list");
    for (const group of upcoming) {
      const match = group.next_match;
      const followed = group.followed_team || group.team_name || match.team;
      const box = this._el("article", undefined,
        "fbm-fixture fbm-next-fixture");
      box.setAttribute("aria-label", "Tu equipo: " + (followed || ""));
      const top = this._el("div", undefined, "fbm-match-header");
      top.append(this._el("strong", Number.isInteger(match.jornada)
        ? "Jornada " + match.jornada : "Jornada sin indicar"));
      top.append(this._el("span", this._when(match, language),
        "fbm-player-caption"));
      box.append(top);
      const teams = this._el("div", undefined, "fbm-fixture-teams");
      teams.append(this._side(match, group, "local",
        fbmCrestKey(match.local) === fbmCrestKey(followed)));
      teams.append(this._el("strong", "vs", "fbm-fixture-score"));
      teams.append(this._side(match, group, "visitante",
        fbmCrestKey(match.visitante) === fbmCrestKey(followed)));
      box.append(teams);
      const meta = [group.competition_name, group.group_name,
        group.phase_name].filter(Boolean).join(" · ");
      if (meta) box.append(this._el("p", meta, "fbm-player-caption"));
      const venue = typeof match.venue === "string" ? match.venue.trim() : "";
      const address = typeof match.address === "string"
        ? match.address.trim() : "";
      const location = venue || address;
      if (location) {
        const details = this._el("p", undefined, "fbm-player-caption");
        let maps = "";
        if (typeof match.maps_url === "string") {
          try {
            const url = new URL(match.maps_url);
            if (url.protocol === "https:" &&
                url.hostname === "www.google.com") maps = url.href;
          } catch (_) {}
        }
        if (maps) {
          const link = this._el("a", location, "fbm-venue-link");
          link.href = maps; link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.setAttribute("aria-label", "Ver en Google Maps: " + location);
          details.append(link);
        } else details.append(location);
        box.append(details);
      }
      list.append(box);
    }
    if (upcoming.length) card.append(list);
    fbmTranslateTree(card, language);
    this.shadowRoot.replaceChildren(style, card);
  }
}

class FBMCardEditor extends HTMLElement {
  setConfig(config) {
    if (JSON.stringify(config) === JSON.stringify(this._config)) return;
    this._config = { ...config };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    const groups = this._groups();
    if (JSON.stringify(groups) !== this._groupsSignature) this._render();
  }

  get _competitionMode() {
    return ["competicion", "proximos"].includes(this._config?.tipo_tarjeta);
  }

  _groups() {
    if (!this._config || (!this._competition && !this._competitionMode)) return [];
    const groups = this._hass?.states?.[this._config.entity || "sensor.competiciones"]?.attributes?.groups;
    return Array.isArray(groups) ? groups : [];
  }

  _update(patch, redraw = false) {
    const config = { ...this._config, ...patch };
    for (const key of Object.keys(patch)) {
      if (patch[key] === undefined) delete config[key];
    }
    this._config = config;
    if (redraw) this._render();
    this.dispatchEvent(new CustomEvent("config-changed", {
      detail: { config }, bubbles: true, composed: true
    }));
  }

  _field(parent, label, value, onChange, { type = "text", options, min, max, placeholder, pattern, required, live = false } = {}) {
    const field = document.createElement("label");
    const caption = document.createElement("span");
    caption.textContent = label;
    field.append(caption);
    const control = document.createElement(options ? "select" : "input");
    if (options) {
      for (const [key, title] of options) {
        const option = document.createElement("option");
        option.value = key;
        option.textContent = title;
        control.append(option);
      }
    } else {
      control.type = type;
      if (min !== undefined) control.min = min;
      if (max !== undefined) control.max = max;
      if (placeholder) control.placeholder = placeholder;
      if (pattern) control.pattern = pattern;
      if (required) control.required = true;
    }
    if (type === "checkbox") {
      field.className = "toggle";
      control.checked = value === true;
    } else control.value = value ?? "";
    control.addEventListener(live ? "input" : "change", () => {
      if ((type === "number" && !control.value) || (control.checkValidity && !control.checkValidity())) {
        control.reportValidity?.();
        return;
      }
      onChange(type === "checkbox" ? control.checked : control.value);
    });
    field.append(control);
    parent.append(field);
  }

  _render() {
    const config = this._config;
    if (!config) return;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const advancedOpen = this.shadowRoot.querySelector?.("details")?.open;
    const style = document.createElement("style");
    style.textContent = `
      :host { display: block; color: var(--primary-text-color); }
      label { display: grid; gap: 6px; margin: 0 0 16px; font-weight: 500; }
      input:not([type=checkbox]), select {
        width: 100%; min-height: 40px; box-sizing: border-box; padding: 8px 10px;
        border: 1px solid var(--divider-color, #ccc); border-radius: 8px;
        background: var(--card-background-color, #fff); color: inherit; font: inherit;
      }
      input:focus-visible, select:focus-visible, summary:focus-visible, button:focus-visible {
        outline: 2px solid var(--primary-color); outline-offset: 2px;
      }
      input[type=checkbox] { accent-color: var(--primary-color); }
      .toggle { display: flex; align-items: center; justify-content: space-between; }
      details { margin-top: 12px; }
      summary { cursor: pointer; margin-bottom: 12px; font-weight: 600; }
      p { margin: 0 0 16px; color: var(--secondary-text-color); }
      fieldset { border: 1px solid var(--divider-color); border-radius: 8px; margin: 0 0 12px; }
      button { cursor: pointer; padding: 7px 10px; border: 1px solid var(--divider-color);
        border-radius: 6px; background: var(--card-background-color, #fff); color: inherit; font: inherit; }
    `;
    const form = document.createElement("div");
    const edit = (parent, label, key, options = {}) =>
      this._field(parent, label, config[key] ?? options.default, value =>
        this._update({ [key]: value === "" ? undefined : value }, options.redraw), options);
    if (!(config.modo_experimental === true && config.tipo_tarjeta === "jugador")) {
      edit(form, "Título", "title", { live: true });
    }
    edit(form, "Idioma", "idioma", {default: "auto", redraw: true, options: [
      ["auto", "Automático (Home Assistant)"], ["es", "Español"],
      ["en", "Inglés"]]});
    const groups = this._groups();
    this._groupsSignature = JSON.stringify(groups);
    const mode = config.modo_experimental === true ? config.tipo_tarjeta || "busqueda" : "entidades";
    if (!this._competition) {
      const types = [
        ["busqueda", "Buscar equipos", "Busca un equipo de la FBM desde el panel y consulta sus partidos, clasificación y jugadores."],
        ["competicion", "Competición", "Muestra la clasificación y los últimos resultados de una competición."],
        ["equipo", "Equipo fijo", "Muestra los partidos, la clasificación y los jugadores del equipo que elijas en el editor."],
        ["proximos", "Próximos partidos", "Muestra el próximo partido de todos los equipos seguidos, ordenados por fecha y hora."],
        ["jugador", "Seguir jugador", "Muestra la foto y las estadísticas disponibles de un jugador. Abre su ficha para ver el detalle por partido."]
      ];
      this._field(form, "Tipo de tarjeta", mode, value => {
        const patch = { modo_experimental: value !== "entidades" };
        if (value !== "entidades") patch.tipo_tarjeta = value;
        if (value !== mode) this._search = null;
        if (value === "equipo" && !config.id_tarjeta && !config.equipo_fijo) {
          const suffix = window.crypto?.randomUUID?.() || Math.random().toString(36).slice(2);
          patch.id_tarjeta = "fbm-equipo-" + suffix;
        }
        this._update(patch, true);
      }, { options: [...(mode === "entidades" ? [["entidades", "Selecciona un tipo"]] : []),
        ...types.map(([value, label]) => [value, label])] });
      const selectedType = types.find(([value]) => value === mode);
      if (selectedType) {
        const description = document.createElement("p");
        description.className = "muted";
        description.textContent = selectedType[2];
        form.append(description);
      }
    }
    if (this._competition || this._competitionMode) {
      edit(form, "Sensor de competiciones", "entity", {
        default: "sensor.competiciones", redraw: true, pattern: "sensor\\.[a-z0-9_]+"
      });
      if (this._competition) edit(form, "Pestaña inicial", "initial_tab", {
        default: "ranking", options: [["ranking", "Clasificación"], ["upcoming", "Próximos partidos"]]
      });
      if (config.tipo_tarjeta === "proximos") {
        fbmTranslateTree(form, fbmLanguage(config, this._hass));
        this.shadowRoot.replaceChildren(style, form);
        return;
      }
      const index = config.group_index ?? 0;
      const options = groups.map((group, position) => [String(position),
        [group.competition_name || group.team_name || "Competición " + (position + 1),
          group.group_name, group.season_id].filter(Boolean).join(" · ")]);
      if (options.length && !options.some(([value]) => Number(value) === index))
        options.push([String(index), "Grupo " + (index + 1) + " (sin datos)"]);
      this._field(form, "Competición inicial", options.length ? String(index) : index + 1,
        value => this._update({ group_index: Number(value) - (options.length ? 0 : 1) }),
        options.length ? { options } : { type: "number", min: 1, max: 50 });
    } else {
      if (mode === "jugador") {
        if (config.jugador_fijo?.nombre && config.equipo_fijo?.nombre) {
          const current = document.createElement("p");
          current.textContent = config.jugador_fijo.nombre + " · " + config.equipo_fijo.nombre;
          form.append(current);
        }
        const byPlayer = this._followSearchBy !== "equipo";
        this._field(form, "Buscar por", byPlayer ? "jugador" : "equipo", value => {
          this._followSearchBy = value;
          this._search = null;
          this._render();
        }, {options: [["equipo", "Equipo"], ["jugador", "Nombre y apellidos"]]});
        if (byPlayer) this._playerSearch(form);
        else this._teamSearch(form, true);
      }
      if (mode === "equipo") {
        const hint = document.createElement("p");
        hint.textContent = config.equipo_fijo?.nombre
          ? "Equipo configurado: " + config.equipo_fijo.nombre
          : "Elige el equipo con el buscador de abajo.";
        form.append(hint);
        this._teamSearch(form);
      }
      const advanced = document.createElement("details");
      advanced.open = !!advancedOpen;
      const summary = document.createElement("summary");
      summary.textContent = "Opciones avanzadas";
      advanced.append(summary);
      if (mode === "busqueda") edit(form, "Mostrar consulta manual de horarios", "mostrar_horarios", { type: "checkbox" });
      if (mode === "equipo") {
        edit(advanced, "Mostrar diagnóstico de fotos", "mostrar_diagnostico", { type: "checkbox" });
        if (config.equipo_fijo) {
          for (const [key, label] of [["id", "ID oficial del equipo"], ["nombre", "Nombre del equipo"],
              ["club", "Club"], ["categoria", "Categoría"], ["temporada", "Temporada"]]) {
            this._field(advanced, label, config.equipo_fijo[key], value => {
              if (value.trim()) this._update({ equipo_fijo: { ...this._config.equipo_fijo, [key]: value.trim() } });
            });
          }
        }
      }
      if (mode === "equipo") form.append(advanced);
    }
    fbmTranslateTree(form, fbmLanguage(config, this._hass));
    this.shadowRoot.replaceChildren(style, form);
  }

  async _playersOnDashboard(query, entry, rosters) {
    const dashboard = window.location?.pathname.split("/")[1];
    const request = {type: "lovelace/config"};
    if (dashboard && dashboard !== "lovelace") request.url_path = dashboard;
    const config = await this._hass.callWS(request);
    const terms = fbmNameTokens(query);
    if (!terms.length) return [];
    const matches = [];
    const teams = new Map();
    const visit = node => {
      if (Array.isArray(node)) {
        node.forEach(visit);
      } else if (node && typeof node === "object") {
        if (node.type === "custom:fbm-card" && node.tipo_tarjeta === "equipo") {
          const team = fbmRestoreExperimentalTeam(this._hass, node, entry) || node.equipo_fijo;
          if (typeof team?.id === "string" && team.id) teams.set(team.id, team);
        }
        if (node.type === "custom:fbm-card" && node.tipo_tarjeta === "jugador") {
          const player = node.jugador_fijo, team = node.equipo_fijo;
          if (typeof player?.id === "string" && player.id &&
              typeof player.nombre === "string" && typeof team?.id === "string" && team.id) {
            if (fbmMatchesName(player.nombre, terms)) {
              const {id, nombre, categoria, temporada} = team;
              matches.push({jugador: {id: player.id, nombre: player.nombre},
                equipo: {id, nombre, categoria, temporada}});
            }
          }
        }
        for (const key of ["views", "sections", "cards", "card", "badges"]) visit(node[key]);
      }
    };
    visit(config);
    const pending = [...teams.values()].filter(team => !rosters.some(roster => roster.team.id === team.id));
    for (let index = 0; index < pending.length; index += 3) {
      await Promise.allSettled(pending.slice(index, index + 3).map(async team => {
        const result = await this._hass.callWS({
          type: "fbm/team/players", entry_id: entry, equipo: team.id
        });
        if (!Array.isArray(result?.jugadores)) return;
        rosters.push({team, players: result.jugadores});
      }));
    }
    return matches;
  }

  _playerSearch(form) {
    const state = this._search ||= {query: "", players: [], message: "", busy: false};
    const label = document.createElement("label");
    label.textContent = "Nombre y apellidos";
    const input = document.createElement("input");
    input.type = "search";
    input.maxLength = 100;
    input.value = state.query;
    input.addEventListener("input", () => { state.query = input.value; });
    label.append(input);
    const submit = document.createElement("button");
    submit.type = "button";
    submit.textContent = "Buscar jugador";
    submit.disabled = state.busy;
    const hint = document.createElement("p");
    hint.textContent = "Busca en FBM, las plantillas archivadas, los equipos fijados en este panel y los jugadores guardados.";
    const results = document.createElement("div");
    results.setAttribute("aria-live", "polite");
    results.textContent = state.message;
    submit.addEventListener("click", async () => {
      const texto = input.value.trim();
      if (state.busy) return;
      if (texto.length < 2) {
        results.textContent = "Escribe al menos dos caracteres.";
        return;
      }
      state.players = [];
      state.busy = true;
      state.message = "Buscando jugadores…";
      this._render();
      try {
        const {entries} = await this._hass.callWS({type: "fbm/client/entries"});
        if (entries?.length !== 1) throw Error("Entrada FBM no disponible");
        state.entry = entries[0];
        const scope = fbmRosterScope(state.entry);
        const cached = fbmLoadedRosters.get(this._hass.connection || this._hass);
        const rosters = [...(cached?.values() || [])].filter(roster => roster.scope === scope);
        const [online, archived, saved] = await Promise.allSettled([
          this._hass.callWS({type: "fbm/player/search", entry_id: state.entry, texto}),
          this._hass.callWS({type: "fbm/player/search_archived", entry_id: state.entry, texto}),
          this._playersOnDashboard(texto, state.entry, rosters)
        ]);
        const players = result => result.status === "fulfilled" &&
          Array.isArray(result.value?.jugadores) ? result.value.jugadores : [];
        const local = players(archived);
        const keys = new Set(local.map(row => JSON.stringify([row.jugador.id, row.equipo.id])));
        const terms = fbmNameTokens(texto);
        const nearby = [];
        for (const roster of rosters) {
          const {id, nombre, categoria, temporada} = roster.team;
          for (const player of roster.players) {
            if (typeof player?.id === "string" && player.id &&
                typeof player.nombre === "string" && fbmMatchesName(player.nombre, terms)) {
              nearby.push({jugador: {id: player.id, nombre: player.nombre},
                equipo: {id, nombre, categoria, temporada}});
            }
          }
        }
        for (const row of [...nearby, ...(saved.status === "fulfilled" ? saved.value : [])]) {
          const key = JSON.stringify([row.jugador.id, row.equipo.id]);
          if (!keys.has(key)) { local.push(row); keys.add(key); }
        }
        const ids = new Set(local.map(row => row.jugador.id));
        state.players = [...local, ...players(online).filter(row => !ids.has(row.jugador.id))];
        if (state.players.length) {
          state.message = online.status === "rejected" ? "Resultados del archivo local." : "";
        } else if (online.status === "rejected") {
          state.message = archived.status === "rejected"
            ? "No se pudo consultar FBM ni el archivo local."
            : "FBM no completó la búsqueda. El archivo local no contiene coincidencias.";
        } else if (online.value?.registros > 0) {
          state.message = "FBM devolvió " + online.value.registros + " registros sin identificación de jugador utilizable.";
        } else {
          state.message = "Sin coincidencias. Prueba con el nombre acentuado, un apellido o busca por equipo.";
        }
      } catch (_) {
        state.message = "No se pudo buscar en el archivo FBM.";
      } finally {
        state.busy = false;
        if (this._search === state) this._render();
      }
    });
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") { event.preventDefault(); submit.click(); }
    });
    if (state.players.length) {
      this._field(results, "Jugador", "", async value => {
        if (value === "" || state.busy) return;
        const row = state.players[Number(value)];
        if (!row) return;
        let selection = row;
        if (!row.equipo.id) {
          state.busy = true;
          state.message = "Comprobando equipo del jugador…";
          this._render();
          try {
            selection = await this._hass.callWS({
              type: "fbm/player/search_selection", entry_id: state.entry, jugador: row.jugador.id
            });
            if (!selection?.equipo?.id || selection.jugador?.id !== row.jugador.id) throw Error("Equipo no disponible");
          } catch (_) {
            state.message = "FBM no ha facilitado el equipo de este jugador. Prueba a buscar por equipo.";
            return;
          } finally {
            state.busy = false;
            if (this._search === state) this._render();
          }
        }
        if (this._search !== state) return;
        this._search = null;
        this._update({equipo_fijo: selection.equipo, jugador_fijo: selection.jugador}, true);
      }, {options: [["", "Selecciona un jugador"], ...state.players.map(({equipo, jugador}, i) =>
        [String(i), [jugador.nombre, equipo.nombre, equipo.categoria, equipo.temporada].filter(Boolean).join(" · ")])]});
    }
    form.append(hint, label, submit, results);
  }

  _teamSearch(form, followPlayer = false) {
    const state = this._search ||= { query: "", teams: [], message: "", busy: false };
    const label = document.createElement("label");
    label.textContent = "Nombre del equipo";
    const input = document.createElement("input");
    input.type = "search";
    input.maxLength = 100;
    input.placeholder = "Por ejemplo, Pintobasket";
    input.value = state.query;
    input.addEventListener("input", () => { state.query = input.value; });
    label.append(input);
    const search = document.createElement("button");
    search.type = "button";
    search.textContent = "Buscar en FBM";
    search.disabled = state.busy;
    const results = document.createElement("div");
    results.setAttribute("aria-live", "polite");
    results.textContent = state.message;
    search.addEventListener("click", async () => {
      const texto = input.value.trim();
      if (state.busy) return;
      if (!texto) {
        results.textContent = "Escribe el nombre de un equipo para buscar.";
        input.focus?.();
        return;
      }
      state.query = texto;
      state.busy = true;
      state.teams = [];
      state.roster = null;
      state.teamIndex = "";
      state.message = "Buscando equipos…";
      this._render();
      try {
        const entry = await this._hass?.callWS?.({ type: "fbm/client/entries" });
        if (entry?.entries?.length !== 1) throw new Error("FBM entry unavailable");
        const response = await this._hass.callWS({
          type: "fbm/team/search", entry_id: entry.entries[0], texto, skip: 0
        });
        state.teams = Array.isArray(response?.equipos)
          ? response.equipos.filter(team => fbmExperimentalTeamIsValid(team)) : [];
        state.message = state.teams.length ? "" : "No se han encontrado equipos.";
      } catch (_) {
        state.message = "No se pudo buscar. Comprueba que FBM está conectado.";
      } finally {
        state.busy = false;
        if (this._search === state) this._render();
      }
    });
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        search.click();
      }
    });
    if (state.teams.length) {
      this._field(results, "Equipo, categoría y temporada", state.teamIndex ?? "", async index => {
        const team = index === "" ? null : state.teams[Number(index)];
        if (!team) return;
        const { id, nombre, club, categoria, temporada, escudo } = team;
        const equipo_fijo = { id, nombre, club, categoria, temporada };
        if (typeof escudo === "string") equipo_fijo.escudo = escudo;
        if (followPlayer) {
          if (state.busy) return;
          state.teamIndex = index;
          state.roster = null;
          state.busy = true;
          state.message = "Cargando plantilla…";
          this._render();
          try {
            const {entries} = await this._hass.callWS({type: "fbm/client/entries"});
            if (entries?.length !== 1) throw Error("Entrada FBM no disponible");
            const {jugadores} = await this._hass.callWS({
              type: "fbm/team/players", entry_id: entries[0], equipo: equipo_fijo.id
            });
            const players = Array.isArray(jugadores) ? jugadores.filter(player =>
              typeof player?.id === "string" && player.id &&
              typeof player.nombre === "string" && player.nombre) : [];
            players.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
            state.roster = {team: equipo_fijo, players};
            state.message = players.length ? "" : "FBM no ha publicado la plantilla.";
          } catch (_) {
            state.teamIndex = "";
            state.message = "No se pudo cargar la plantilla.";
          } finally {
            state.busy = false;
            if (this._search === state) this._render();
          }
          return;
        }
        this._search = null;
        this._update({ equipo_fijo }, true);
      }, { options: [["", "Selecciona un equipo"], ...state.teams.map((team, index) =>
        [String(index), [team.nombre, team.categoria, team.temporada].join(" · ")])] });
    }
    if (followPlayer && state.roster?.players.length) {
      const {team, players} = state.roster;
      const nameLabel = document.createElement("label");
      nameLabel.textContent = "Nombre y apellidos del jugador";
      const nameInput = document.createElement("input");
      nameInput.type = "text";
      nameInput.placeholder = "Buscar en la plantilla";
      const matches = document.createElement("div");
      const tokens = value => value.normalize("NFD").replace(/\p{M}/gu, "")
        .toLocaleLowerCase("es").split(/[^\p{L}\p{N}]+/u).filter(Boolean);
      const filter = () => {
        const query = tokens(nameInput.value || "");
        const visible = players.map((player, index) => [player, index])
          .filter(([player]) => {
            const name = tokens(player.nombre);
            return query.every(term => name.some(word => word.startsWith(term)));
          });
        matches.replaceChildren();
        if (!visible.length) {
          const empty = document.createElement("p");
          empty.textContent = "Ningún jugador de esta plantilla coincide.";
          matches.append(empty);
          return;
        }
        this._field(matches, "Jugador", "", index => {
          if (index === "") return;
          const player = players[Number(index)];
          if (!player) return;
          const {id, nombre} = player;
          this._search = null;
          this._update({ equipo_fijo: team, jugador_fijo: {id, nombre} }, true);
        }, {options: [["", "Selecciona un jugador"], ...visible.map(([player, index]) =>
          [String(index), player.nombre])]});
      };
      nameInput.addEventListener("input", filter);
      nameLabel.append(nameInput);
      results.append(nameLabel, matches);
      filter();
    }
    form.append(label, search, results);
  }
}

class FBMCompetitionCardEditor extends FBMCardEditor {
  get _competition() { return true; }
}


if (!customElements.get("fbm-card-editor"))
  customElements.define("fbm-card-editor", FBMCardEditor);
if (!customElements.get("fbm-competition-card-editor"))
  customElements.define("fbm-competition-card-editor", FBMCompetitionCardEditor);

if (!customElements.get("fbm-competition-card"))
  customElements.define("fbm-competition-card", FBMCompetitionCard);
if (!customElements.get("fbm-next-matches-card"))
  customElements.define("fbm-next-matches-card", FBMNextMatchesCard);
window.customCards = window.customCards || [];


if (!customElements.get("fbm-card")) customElements.define("fbm-card", FBMCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === "fbm-card")) {
  window.customCards.push({ type: "fbm-card", name: "FBM Card", description: "Busca equipos FBM y consulta partidos, clasificación y jugadores", preview: true });
}




