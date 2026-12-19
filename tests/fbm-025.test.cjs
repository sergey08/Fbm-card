"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const source = fs.readFileSync("fbm-card.js", "utf8");
class E {
  constructor(tag) {
    this.tagName = tag; this.children = []; this.listeners = {};
    this.attributes = {}; this.textContent = ""; this.shadowRoot = null;
    this.style = {}; this.childNodes = this.children; this.nodeType = 1;
  }
  append(...nodes) { this.children.push(...nodes); }
  addEventListener(name, cb) { this.listeners[name] = cb; }
  replaceChildren(...nodes) { this.children = nodes; this.childNodes = nodes; }
  attachShadow() { this.shadowRoot = new E("shadow"); return this.shadowRoot; }
  setAttribute(name, value) { this.attributes[name] = value; }
  getAttribute(name) { return this.attributes[name]; }
}
function load() {
  const registry = new Map();
  const context = {HTMLElement: E, document: {createElement: t => new E(t)},
    customElements: {define: (k, v) => registry.set(k, v),
      get: k => registry.get(k)},
    window: {customCards: []}, console, URL};
  vm.runInNewContext(source, context);
  return {registry, context};
}
function walk(node, pred, found = []) {
  if (pred(node)) found.push(node);
  for (const child of node.children || []) walk(child, pred, found);
  return found;
}
const view = {_element: (tag, text = "", cls = "") => {
  const el = new E(tag); el.textContent = text; el.className = cls; return el;
}};

test("standings show trophy for leader and green/red arrows", () => {
  const {registry} = load();
  const c = new (registry.get("fbm-competition-card"))();
  c.setConfig({entity: "sensor.competiciones"});
  c.hass = {states: {"sensor.competiciones": {state: "1", attributes: {groups: [{
    season_id: "26/27", phase_id: "p", group_id: "g",
    round_status: {current: 3, last_completed: 2, next: 4},
    ranking: [
      {id: "a", equipo: "Equipo A", posicion: 1, jugados: 3, ganados: 3,
       perdidos: 0, puntos: 6, delta_posicion: 2},
      {id: "b", equipo: "Equipo B", posicion: 2, jugados: 3, ganados: 2,
       perdidos: 1, puntos: 5, delta_posicion: -1},
      {id: "c", equipo: "Equipo C", posicion: 3, jugados: 3, ganados: 1,
       perdidos: 2, puntos: 4}
    ]}]}}}};
  assert.equal(walk(c.shadowRoot, x => x.className === "fbm-cup").length, 1);
  const up = walk(c.shadowRoot, x => x.className === "fbm-pos-up");
  const down = walk(c.shadowRoot, x => x.className === "fbm-pos-down");
  assert.equal(up.length, 1);
  assert.match(up[0].title, /Sube 2 puestos/);
  assert.equal(down.length, 1);
  assert.match(down[0].title, /Baja 1 puesto/);
  // Fixed position column: every row keeps number + icon slot, even
  // without trophy/arrow, so team names stay aligned.
  assert.equal(walk(c.shadowRoot,
    x => x.className === "fbm-position-number").length, 3);
  assert.equal(walk(c.shadowRoot,
    x => x.className === "fbm-position-icon").length, 3);
  assert.match(source, /\.fbm-position-number\{flex:0 0 1\.5em/);
  assert.match(source, /\.fbm-position-icon\{flex:0 0 2\.2em/);
});

test("timeline filters by team and shirt number", () => {
  const render = vm.runInNewContext(
    source.slice(source.indexOf("function renderFBMTimeline("),
      source.indexOf("function renderFBMFixtures(")) +
    "\nrenderFBMTimeline");
  const panel = new E("div");
  const events = [
    {period: 1, action: "CANASTA-2P", side: "local", number: "7",
     name: "Ana", score: [2, 0], clock: "09:00"},
    {period: 1, action: "CANASTA-3P", side: "visitante", number: "7",
     name: "Bea", score: [2, 3], clock: "08:00"},
    {period: 1, action: "FALTA-COMETIDA", side: "local", number: "9",
     name: "Cid", score: [2, 3], clock: "07:00"}
  ];
  render(view, panel, {local: "A", visitante: "B",
    marcador: {local: 2, visitante: 3}}, events);
  const selects = walk(panel, x => x.tagName === "select");
  assert.equal(selects.length, 3);
  const [, teamFilter, playerFilter] = selects;
  teamFilter.value = "local";
  teamFilter.listeners.change();
  assert.equal(walk(panel, x => x.className === "fbm-event").length, 2);
  playerFilter.value = "local:7";
  playerFilter.listeners.change();
  const rows = walk(panel, x => x.className === "fbm-event");
  assert.equal(rows.length, 1);
  assert.match(rows[0].children[1].textContent, /Canasta \+2/);
});

test("player chart metric selector switches metric", () => {
  const render = vm.runInNewContext(
    source.slice(source.indexOf("const FBM_PLAYER_METRICS"),
      source.indexOf("function renderFBMRoster(")) +
    "\nrenderFBMPlayerPoints");
  const details = new E("div");
  render(view, details, [
    {fecha: "01/11/2026", rival: "A", puntos: 10, asistencias: 2,
     valoracion: -3},
    {fecha: "08/11/2026", rival: "B", puntos: 4, asistencias: 5,
     valoracion: 7}
  ]);
  const select = walk(details, x => x.tagName === "select")[0];
  assert.ok(select);
  assert.equal(select.value, "puntos");
  select.value = "asistencias";
  select.listeners.change();
  assert.ok(walk(details, x => x.textContent === "Asist. por partido").length);
  assert.ok(walk(details, x => /5 asist\./.test(x.title || "")).length);
});

test("language auto follows HA and config can force English", () => {
  const fns = vm.runInNewContext(
    source.slice(source.indexOf("const FBM_I18N_EN"),
      source.indexOf("// Position cell")) +
    "\n({fbmLanguage, fbmTranslateText})");
  assert.equal(fns.fbmLanguage({}, {language: "en"}), "en");
  assert.equal(fns.fbmLanguage({}, {language: "es-ES"}), "es");
  assert.equal(fns.fbmLanguage({idioma: "en"}, {language: "es"}), "en");
  assert.equal(fns.fbmLanguage({idioma: "es"}, {language: "en"}), "es");
  assert.equal(fns.fbmLanguage({}, {}), "es");
  assert.equal(fns.fbmTranslateText("Clasificación"), "Standings");
  assert.equal(fns.fbmTranslateText("Jornada 9"), "Round 9");
  assert.equal(fns.fbmTranslateText("Equipo Propio"), "Equipo Propio");
});

test("standings round navigation never goes to future rounds", () => {
  const byRound = [1, 2, 3].map(jornada => ({jornada, clasificacion: []}));
  const navFor = selected => {
    const calls = [];
    const nav = vm.runInNewContext(
      source.slice(source.indexOf("function fbmRankingRoundNav("),
        source.indexOf("function fbmFixtureCrestRange(")) +
      "\nfbmRankingRoundNav")(
        (tag, text = "", cls = "") => {
          const el = new E(tag); el.textContent = text; el.className = cls;
          el.addEventListener = (name, fn) => { el._click = fn; };
          el.setAttribute = (name, value) => { el[name] = value; };
          el.append = (...kids) => { el.children.push(...kids); };
          return el;
        }, byRound, selected, round => calls.push(round));
    return {nav, calls};
  };
  // Current round: right disabled, left goes to last played round.
  let {nav, calls} = navFor(null);
  assert.equal(nav.children[1].textContent, "Jornada actual");
  assert.equal(nav.children[2].disabled, true);
  assert.equal(nav.children[0].disabled, false);
  nav.children[0]._click();
  assert.deepEqual(calls, [3]);
  // Middle round: both ways; right from last returns to current.
  ({nav, calls} = navFor(2));
  nav.children[0]._click(); nav.children[2]._click();
  assert.deepEqual(calls, [1, 3]);
  ({nav, calls} = navFor(3));
  nav.children[2]._click();
  assert.deepEqual(calls, [null]);
  // First round: left disabled.
  ({nav} = navFor(1));
  assert.equal(nav.children[0].disabled, true);
});

test("followed team row is highlighted in every standings table", () => {
  // Shared amber accent, distinct from the primary colour, bold name.
  assert.match(source, /\.fbm-current-team\{background:color-mix\(in srgb,#f59e0b 26%/);
  assert.match(source, /box-shadow:inset 4px 0 #f59e0b/);
  assert.match(source, /\.fbm-current-team \.fbm-standing-name,\.fbm-current-team \.team\{font-weight:800\}/);
  // Fixed-team table marks the pinned team; competition and team-detail
  // tables mark the followed team of the group (current and past rounds,
  // since rows come from the same round navigation).
  assert.match(source, /pinned\?\.id && team\.id === pinned\.id/);
  assert.match(source, /fbmCrestKey\(team\.equipo\) === fbmCrestKey\(followedName\)/);
  // Third use: the "Próximos partidos" card (v0.2.26) marks each
  // followed team; fourth (v0.2.26b3): its archived-crest loader
  // anchors on the followed team of the group.
  assert.equal((source.match(/group\.followed_team \|\| group\.team_name/g) || []).length, 4);
});
