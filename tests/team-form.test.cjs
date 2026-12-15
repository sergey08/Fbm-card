"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const source = fs.readFileSync("fbm-card.js", "utf8");
class E {
  constructor(tag) {
    this.tagName = tag; this.children = []; this.listeners = {}; this.attributes = {};
    this.textContent = ""; this.shadowRoot = null; this.style = {}; this.hidden = false;
  }
  append(...nodes) { this.children.push(...nodes); }
  addEventListener(name, cb) { this.listeners[name] = cb; }
  replaceChildren(...nodes) { this.children = nodes; }
  attachShadow() { this.shadowRoot = new E("shadow"); return this.shadowRoot; }
  setAttribute(name, value) { this.attributes[name] = value; }
}
function walk(node, pred, found = []) {
  if (node && pred(node)) found.push(node);
  for (const child of node?.children || []) walk(child, pred, found);
  return found;
}
const MATCHES = [
  { local: "Equipo A", visitante: "Equipo B", fecha: "04/10/2026", jornada: 1, marcador: { local: 74, visitante: 24 } },
  { local: "Equipo C", visitante: "Equipo A", fecha: "11/10/2026", jornada: 2, marcador: { local: 60, visitante: 70 } },
  { local: "Equipo A", visitante: "Equipo D", fecha: "18/10/2026", jornada: 3, marcador: { local: 50, visitante: 55 } },
  { local: "Equipo B", visitante: "Equipo A", fecha: "25/10/2026", jornada: 4, marcador: { local: 40, visitante: 65 } },
  { local: "Equipo A", visitante: "Equipo C", fecha: "01/11/2026", jornada: 5, marcador: { local: 80, visitante: 30 } },
  { local: "Equipo D", visitante: "Equipo A", fecha: "08/11/2026", jornada: 6, marcador: { local: 45, visitante: 75 } },
  { local: "Equipo A", visitante: "Equipo B", fecha: "15/11/2026", jornada: 7 },
  { local: "Equipo E", visitante: "Equipo F", fecha: "08/11/2026", jornada: 6, marcador: { local: 10, visitante: 10 } },
];
async function openTeam(matches, puntos = 10) {
  const registry = new Map();
  const context = { HTMLElement: E, document: { createElement: t => new E(t) },
    customElements: { define: (k, v) => registry.set(k, v), get: k => registry.get(k) },
    window: { customCards: [] }, console, URL };
  vm.runInNewContext(source, context);
  const c = new (registry.get("fbm-competition-card"))();
  c.setConfig({ entity: "sensor.competiciones" });
  const hass = points => ({ states: { "sensor.competiciones": { state: "1", attributes: { groups: [{
    season_id: "26/27", phase_id: "phase", group_id: "group", matches: 30,
    ranking: [{ id: "team1", equipo: "Equipo A", posicion: 1, jugados: 6, puntos, escudo: "" }],
  }] } } }, callWS: async request => {
    if (request.type === "fbm/client/entries") return { entries: ["entry"] };
    if (request.type === "fbm/competition/team_roster")
      return { jugadores: [], partidos: matches };
    if (request.type === "fbm/team/schedule") return { partidos: [] };
    throw Error("Unexpected call " + request.type);
  } });
  c.hass = hass(puntos);
  walk(c.shadowRoot, x => x.tagName === "button" && x.className === "team")[0].listeners.click();
  await new Promise(resolve => setImmediate(resolve));
  return { c, hass };
}

test("forma del equipo: pastillas, racha, medias y balance local/visitante", async () => {
  const { c } = await openTeam(MATCHES);
  const form = walk(c.shadowRoot, x => x.className === "fbm-form");
  assert.equal(form.length, 1);
  const pills = walk(form[0], x => String(x.className).startsWith("fbm-form-pill "));
  assert.deepEqual(pills.map(p => p.textContent), ["V", "D", "V", "V", "V"]);
  const texts = walk(form[0], x => x.textContent).map(x => x.textContent);
  for (const expected of ["3V", "69,0", "42,3", "+26,7", "2-1", "3-0"])
    assert.ok(texts.includes(expected), "falta " + expected);
  const bars = walk(form[0], x => x.className === "fbm-form-game");
  assert.equal(bars.length, 6, "sin marcador y de otros equipos se omiten");
  const caption = walk(form[0], x => x.className === "fbm-form-caption")[0];
  assert.equal(caption.textContent, "Jornada 6 · 08/11/2026 · Equipo D · 75–45");
  bars[0].listeners.click();
  assert.equal(caption.textContent, "Jornada 1 · 04/10/2026 · Equipo B · 74–24");
  assert.equal(bars[0].attributes["aria-pressed"], "true");
});

test("forma del equipo: minimizable y conserva el cierre tras actualizar datos", async () => {
  const { c, hass } = await openTeam(MATCHES);
  const toggle = () => walk(c.shadowRoot, x => x.className === "fbm-form-toggle")[0];
  const body = () => walk(c.shadowRoot, x => x.className === "fbm-form-body")[0];
  assert.equal(body().hidden, false);
  toggle().listeners.click();
  assert.equal(body().hidden, true);
  assert.equal(toggle().attributes["aria-expanded"], "false");
  c.hass = hass(12);
  assert.equal(body().hidden, true, "el bloque no debe reabrirse al actualizar");
  assert.equal(toggle().attributes["aria-expanded"], "false");
  toggle().listeners.click();
  assert.equal(body().hidden, false);
});

test("forma del equipo: sin partidos con marcador no se muestra el bloque", async () => {
  const { c } = await openTeam([
    { local: "Equipo A", visitante: "Equipo B", fecha: "15/11/2026", jornada: 7 },
  ]);
  assert.equal(walk(c.shadowRoot, x => x.className === "fbm-form").length, 0);
});
