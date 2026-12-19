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
  const context = {HTMLElement: E, document: {createElement: t => {
      // Emulate the browser: createElement builds the registered
      // class; an unregistered HTMLElement subclass cannot be
      // constructed directly ("Illegal constructor").
      const cls = registry.get(t);
      return cls ? new cls() : new E(t);
    }},
    customElements: {define: (k, v) => registry.set(k, v),
      get: k => registry.get(k)},
    window: {customCards: []}, console, URL,
    CustomEvent: class { constructor(name, opts) { this.type = name; this.detail = opts?.detail; } }};
  vm.runInNewContext(source, context);
  return {registry, context};
}
function walk(node, pred, found = []) {
  if (!node || typeof node !== "object") return found;
  if (pred(node)) found.push(node);
  for (const child of node.children || []) walk(child, pred, found);
  return found;
}
const texts = root => walk(root, x => x.textContent && x.tagName !== "style")
  .map(x => x.textContent);
function group(name, next) {
  return {season_id: "26/27", phase_id: "p", group_id: name,
    competition_name: "Alv Mas 2ºaño", group_name: "GRUPO 16",
    phase_name: "PRIMERA FASE", team_name: name, followed_team: name,
    ranking: [{id: "t", equipo: name, escudo: "escudo-" + name}],
    next_match: next};
}
const match = (local, visitante, start, extra = {}) => ({
  local, visitante, jornada: 9, start, team: visitante,
  venue: "ANDRES CASADO, PABELLON",
  maps_url: "https://www.google.com/maps/search/?api=1&query=ANDRES",
  escudo_local: "escudo-local", escudo_visitante: "escudo-visitante",
  ...extra});

test("next matches card lists every followed team sorted by kick-off", () => {
  const {registry} = load();
  const card = new (registry.get("fbm-card"))();
  // Existing "Próximos partidos" mode, improved; group_index from an
  // older config must be accepted and ignored.
  card.setConfig({modo_experimental: true, tipo_tarjeta: "proximos",
    title: "Próximos partidos", group_index: 2});
  card.hass = {language: "es", states: {"sensor.competiciones": {
    state: "3", attributes: {groups: [
      group("TARDE", match("RIVAL", "TARDE", "2026-12-20T10:00:00+01:00")),
      group("SIN PARTIDO", null),
      group("GRUPO EGIDO PINTOBASKET NEGRO",
        match("BALONCESTO ARISTOS B", "GRUPO EGIDO PINTOBASKET NEGRO",
          "2026-12-19T13:45:00+01:00")),
    ]}}}};
  const boxes = walk(card._nextMatchesView.shadowRoot,
    x => (x.className || "").includes("fbm-fixture fbm-next-fixture"));
  assert.equal(boxes.length, 2);  // no-next-match group skipped
  assert.match(texts(boxes[0]).join(" "), /PINTOBASKET NEGRO/);
  assert.match(texts(boxes[0]).join(" "), /Jornada 9/);
  assert.match(texts(boxes[0]).join(" "), /19\/12\/2026 · 13:45/);
  assert.match(texts(boxes[0]).join(" "), /GRUPO 16/);
  assert.equal(walk(boxes[0], x => x.tagName === "img").length, 2);
  const followed = walk(boxes[0],
    x => (x.className || "").includes("fbm-next-followed"));
  assert.equal(followed.length, 1);
  assert.match(followed[0].textContent, /PINTOBASKET NEGRO/);
  const link = walk(boxes[0], x => x.tagName === "a")[0];
  assert.match(link.href, /google\.com\/maps/);
  assert.match(link.textContent, /ANDRES CASADO/);
});

test("next matches card empty state and English", () => {
  const {registry} = load();
  const card = new (registry.get("fbm-card"))();
  card.setConfig({modo_experimental: true, tipo_tarjeta: "proximos",
    idioma: "en"});
  card.hass = {language: "es", states: {"sensor.competiciones": {
    state: "1", attributes: {groups: [group("A", null)]}}}};
  // The fake DOM keeps text on elements, so tree translation (which
  // walks real text nodes) is checked through the dictionary instead.
  assert.match(texts(card._nextMatchesView.shadowRoot).join(" "),
    /No hay próximos partidos de los equipos seguidos\./);
  assert.match(source, /"No hay próximos partidos de los equipos seguidos\.":\s*"No upcoming matches for the followed teams\."/);
  assert.match(source, /"Próximos partidos": "Upcoming matches"/);
});

test("next matches view is a registered custom element", () => {
  // Regression v0.2.26b1: FBMNextMatchesCard extended HTMLElement but
  // was never registered and was built with `new`, which throws
  // "Illegal constructor" in a real browser.
  assert.doesNotMatch(source, /new FBMNextMatchesCard\(\)/);
  const {registry} = load();
  assert.ok(registry.get("fbm-next-matches-card"),
    "fbm-next-matches-card must be registered");
  const card = new (registry.get("fbm-card"))();
  card.setConfig({modo_experimental: true, tipo_tarjeta: "proximos"});
  assert.ok(card._nextMatchesView instanceof
    registry.get("fbm-next-matches-card"));
});

test("next matches editor offers title, language and sensor only", () => {
  const {registry} = load();
  const editor = new (registry.get("fbm-card-editor"))();
  editor.setConfig({type: "custom:fbm-card", modo_experimental: true,
    tipo_tarjeta: "proximos", title: "Próximos partidos",
    entity: "sensor.competiciones"});
  const labels = texts(editor.shadowRoot).join(" ");
  assert.match(labels, /Título/);
  assert.match(labels, /Idioma/);
  assert.match(labels, /Sensor de competiciones/);
  assert.match(labels, /todos los equipos seguidos/);
  assert.doesNotMatch(labels, /Competición inicial/);
});

test("next matches: no amber block, team names open team detail", async () => {
  const {registry} = load();
  const card = new (registry.get("fbm-card"))();
  card.setConfig({modo_experimental: true, tipo_tarjeta: "proximos"});
  const g = group("GRUPO EGIDO PINTOBASKET NEGRO",
    match("BALONCESTO ARISTOS B", "GRUPO EGIDO PINTOBASKET NEGRO",
      "2026-12-19T13:45:00+01:00",
      {escudo_local: undefined, escudo_visitante: undefined,
       img_local: "data:image/png;base64,iVBORw0KGgo="}));
  g.ranking = [
    {id: "aristos", equipo: "BALONCESTO ARISTOS B"},
    {id: "pinto", equipo: "GRUPO EGIDO PINTOBASKET NEGRO"}];
  const calls = [];
  card.hass = {language: "es",
    callWS: async msg => { calls.push(msg.type);
      if (msg.type === "fbm/client/entries") return {entries: ["e1"]};
      if (msg.type === "fbm/competition/team_snapshot")
        return {fixtures: {escudos: {
          "GRUPO EGIDO PINTOBASKET NEGRO":
            "data:image/png;base64,iVBORw0KGgo="}}};
      return {jugadores: [], partidos: [], escudos: {}}; },
    states: {"sensor.competiciones": {state: "1",
      attributes: {groups: [g]}}}};
  const view = card._nextMatchesView;
  await new Promise(r => setImmediate(r));
  await new Promise(r => setImmediate(r));
  const boxes = walk(view.shadowRoot,
    x => x.className === "fbm-fixture fbm-next-fixture");
  assert.equal(boxes.length, 1);
  // Regression: the whole match block must not carry the amber
  // followed-row background class.
  assert.doesNotMatch(boxes[0].className, /fbm-current-team/);
  // Crests: inline img_local plus archived crest loaded over WS.
  const imgs = walk(boxes[0], x => x.tagName === "img");
  assert.equal(imgs.length, 2);
  assert.ok(calls.includes("fbm/competition/team_snapshot"));
  // Both team names are buttons opening the existing team detail.
  const buttons = walk(boxes[0], x => x.tagName === "button");
  assert.equal(buttons.length, 2);
  buttons[0].listeners.click();
  assert.ok(view._detail instanceof registry.get("fbm-competition-card"));
  assert.equal(view._detail._teamId, "aristos");
  const back = walk(view.shadowRoot,
    x => x.textContent === "‹ Volver a próximos partidos");
  assert.equal(back.length, 1);
  back[0].listeners.click();
  assert.equal(view._detail, null);
  assert.match(texts(view.shadowRoot).join(" "), /ARISTOS B/);
});

test("next matches crests fall back to schedule when archive has none", async () => {
  // Regression v0.2.26b4, real shape from Iván's HA: sensor
  // next_match and ranking carry no crest fields and the archived
  // fixtures payload has no escudos map, so the b3 card showed no
  // crests. The competition agenda rescues crests from the anchor
  // team's schedule (escudo_local/visitante opaque identifiers);
  // next matches must do the same.
  const {registry} = load();
  const card = new (registry.get("fbm-card"))();
  card.setConfig({modo_experimental: true, tipo_tarjeta: "proximos"});
  const g = group("GRUPO EGIDO PINTOBASKET NEGRO",
    match("BALONCESTO ARISTOS B", "GRUPO EGIDO PINTOBASKET NEGRO",
      "2026-12-19T13:45:00+01:00",
      {escudo_local: undefined, escudo_visitante: undefined}));
  g.ranking = [
    {id: "aristos", equipo: "BALONCESTO ARISTOS B"},
    {id: "pinto", equipo: "GRUPO EGIDO PINTOBASKET NEGRO"}];
  const calls = [];
  card.hass = {language: "es",
    callWS: async msg => { calls.push(msg);
      if (msg.type === "fbm/client/entries") return {entries: ["e1"]};
      if (msg.type === "fbm/competition/team_snapshot")
        return {found: true, fixtures: {partidos: []}};
      if (msg.type === "fbm/team/schedule")
        return {partidos: [{local: "BALONCESTO ARISTOS B",
          visitante: "GRUPO EGIDO PINTOBASKET NEGRO",
          escudo_local: "abc123", escudo_visitante: "def456"}]};
      return {jugadores: [], partidos: [], escudos: {}}; },
    states: {"sensor.competiciones": {state: "1",
      attributes: {groups: [g]}}}};
  const view = card._nextMatchesView;
  for (let i = 0; i < 6; i++) await new Promise(r => setImmediate(r));
  const schedule = calls.find(msg => msg.type === "fbm/team/schedule");
  assert.ok(schedule, "schedule fallback must run");
  assert.equal(schedule.equipo, "pinto");
  assert.ok(schedule.desde <= "2026-12-19" && schedule.hasta >= "2026-12-19");
  const imgs = walk(view.shadowRoot, x => x.tagName === "img");
  assert.equal(imgs.length, 2);
  assert.match(imgs[0].src, /imagenes\.ashx\?tipo=escudo&id=abc123$/);
  assert.match(imgs[1].src, /imagenes\.ashx\?tipo=escudo&id=def456$/);
});
