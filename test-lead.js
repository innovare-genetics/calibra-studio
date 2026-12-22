#!/usr/bin/env node
/* Comprueba el formulario de las landings: que no deja enviar sin los campos obligatorios y que
   el correo que llega lleva cada campo con su etiqueta. Cubre las dos landings, porque initLead
   es genérico: la de clínicas (con calculadora) y la de academias (sin ella).
   Uso: node test-lead.js */
const assert = require('assert');
const fs = require('fs');

const src = fs.readFileSync(__dirname + '/index.html', 'utf8')
  .match(/function initLead\(\)\{[\s\S]*?\n\}\n/)[0];

/* DOM mínimo: los campos del formulario, sus etiquetas y los nodos del resultado */
function montar(campos, extras, attrs) {
  const el = {};
  const mk = (id, v) => (el[id] = {
    id, value: v === undefined ? '' : String(v), textContent: String(v === undefined ? '—' : v),
    required: false, type: 'text', focused: false, hidden: false, disabled: false, href: '',
    focus() { this.focused = true; }, checkValidity() { return /.+@.+\..+/.test(this.value); },
    scrollIntoView() {}
  });
  const orden = [];
  for (const c of campos) { const e = mk(c.id, c.value); e.required = !!c.required; e.type = c.type || 'text'; orden.push(e); }
  for (const id of Object.keys(extras || {})) mk(id, extras[id]);
  ['l-submit', 'l-result', 'l-msg', 'l-mailto'].forEach(id => mk(id, ''));
  el['l-submit'].textContent = 'Enviar';

  const form = {
    id: 'lead', onsubmit: null,
    getAttribute: n => (attrs || {})[n] || null,
    querySelectorAll: () => orden,
    querySelector: sel => {
      const m = /label\[for="(.+)"\]/.exec(sel);
      const c = m && campos.find(x => x.id === m[1]);
      return c ? { textContent: c.label } : null;
    }
  };
  el['lead'] = form;
  return { el, form };
}

function run(campos, extras, attrs) {
  const { el, form } = montar(campos, extras, attrs);
  const sent = {};
  global.document = { getElementById: id => el[id] || null };
  global.reduce = false;
  global.FormData = class { constructor() {} append(k, v) { sent[k] = v; } };
  let posted = false, flujo = null;
  global.fetch = (url, o) => {
    if (!/web3forms/.test(url)) { flujo = { url, o }; return Promise.resolve({}); }
    posted = true; return Promise.resolve({ json: () => ({ success: true }) });
  };
  new Function(src + 'return initLead;')()();
  form.onsubmit({ preventDefault() {} });
  return { el, sent, posted, flujo };
}

/* ---------- landing de academias: sin calculadora ---------- */
const academia = [
  { id: 'l-name', label: 'Nombre', value: 'Ana', required: true },
  { id: 'l-org', label: 'Academia o centro', value: 'Academia Sol', required: true },
  { id: 'l-tel', label: 'Teléfono', value: '656905649', required: true, type: 'tel' },
  { id: 'l-mail', label: 'Correo', value: 'ana@sol.es', required: true, type: 'email' },
  { id: 'l-alumnos', label: 'Alumnos activos, aproximadamente', value: '300', required: true, type: 'number' },
  { id: 'l-profes', label: 'Profesores', value: '30', type: 'number' },
  { id: 'l-altas', label: 'Quién da de alta a los alumnos hoy', value: 'Secretaría, a mano', required: true },
  { id: 'l-when', label: 'Cuándo lo quieres funcionando', value: 'Cuanto antes', required: true },
  { id: 'l-presu', label: 'Inversión inicial prevista para el campus', value: 'Entre 1.000 y 3.000 €', required: true },
  { id: 'l-soft', label: '¿Tenéis ya plataforma? ¿Cuál?', value: '' }
];
const attrsAcad = { 'data-asunto': 'Academia', 'data-origen': 'la landing de academias' };

let r = run(academia, {}, attrsAcad);
assert.ok(r.posted, 'academias: no ha enviado con todos los campos');
assert.strictEqual(r.sent.subject, 'Academia — Academia Sol — Cuanto antes');
assert.match(r.sent.message, /Quién da de alta a los alumnos hoy: Secretaría, a mano/);
assert.match(r.sent.message, /Alumnos activos, aproximadamente: 300/);
assert.match(r.sent.message, /Inversión inicial prevista para el campus: Entre 1\.000 y 3\.000 €/);
assert.match(r.sent.message, /¿Tenéis ya plataforma\? ¿Cuál\?: —/);   // opcional vacío
assert.match(r.sent.message, /Enviado desde la landing de academias/);
assert.ok(!/se escapa al año/.test(r.sent.message), 'academias: no debe colar el bloque de la calculadora');
assert.strictEqual(r.sent.replyto, 'ana@sol.es');
assert.ok(!/anuncio/.test(r.sent.message), 'academias: sin utm no debe nombrar anuncio');

/* el anuncio de procedencia (utm_content) llega en el correo */
global.location = { search: '?utm_source=meta&utm_content=03-garantia' };
r = run(academia, {}, attrsAcad);
assert.match(r.sent.message, /Enviado desde la landing de academias \u00b7 anuncio 03-garantia/);
delete global.location;

/* con data-flujo, la solicitud llega también a Calibra con los nombres que espera el flujo */
global.location = { search: '?utm_content=v1-clases' };
r = run(academia, {}, Object.assign({ 'data-flujo': 'https://calibra.test/hook' }, attrsAcad));
assert.ok(r.posted && r.flujo, 'academias: con data-flujo no ha avisado a Calibra');
assert.strictEqual(r.flujo.url, 'https://calibra.test/hook');
assert.strictEqual(r.flujo.o.mode, 'no-cors');
const q = new URLSearchParams(r.flujo.o.body.toString());
assert.deepStrictEqual(
  ['nombre', 'academia', 'telefono', 'correo', 'alumnos', 'profesores', 'altas', 'cuando', 'inversion', 'plataforma', 'anuncio'].map(k => q.get(k)),
  ['Ana', 'Academia Sol', '656905649', 'ana@sol.es', '300', '30', 'Secretaría, a mano', 'Cuanto antes', 'Entre 1.000 y 3.000 €', '', 'v1-clases']);
assert.strictEqual(q.get('producto'), 'Academia');
assert.match(q.get('respuestas'), /Quién da de alta a los alumnos hoy: Secretaría, a mano/);   // los demás productos se leen de aquí
delete global.location;
assert.strictEqual(run(academia, {}, attrsAcad).flujo, null, 'academias: sin data-flujo no debe llamar a Calibra');

/* obligatorios: ninguno se puede saltar */
for (const falta of ['l-name', 'l-org', 'l-alumnos', 'l-altas', 'l-when']) {
  const v = academia.map(c => c.id === falta ? Object.assign({}, c, { value: '' }) : c);
  r = run(v, {}, attrsAcad);
  assert.ok(!r.posted, 'academias: ha enviado sin ' + falta);
  assert.ok(r.el[falta].focused, 'academias: sin foco en ' + falta);
}

/* teléfono corto y correo inválido siguen validándose por tipo */
r = run(academia.map(c => c.id === 'l-tel' ? Object.assign({}, c, { value: '12345' }) : c), {}, attrsAcad);
assert.ok(!r.posted && r.el['l-tel'].focused, 'academias: ha aceptado un teléfono corto');
r = run(academia.map(c => c.id === 'l-mail' ? Object.assign({}, c, { value: 'ana' }) : c), {}, attrsAcad);
assert.ok(!r.posted && r.el['l-mail'].focused, 'academias: ha aceptado un correo inválido');

/* ---------- landing de clínicas: la calculadora sí se adjunta ---------- */
const clinica = [
  { id: 'l-name', label: 'Nombre', value: 'Marta', required: true },
  { id: 'l-org', label: 'Clínica', value: 'Clínica Luz', required: true },
  { id: 'l-tel', label: 'Teléfono', value: '656905649', required: true, type: 'tel' },
  { id: 'l-mail', label: 'Correo', value: 'marta@luz.es', required: true, type: 'email' },
  { id: 'l-role', label: 'Tu papel en la clínica', value: 'Soy el dueño o la dueña', required: true },
  { id: 'l-when', label: 'Cuándo lo quieres funcionando', value: 'Este mes', required: true },
  { id: 'l-soft', label: 'Programa de gestión que usáis (si lo sabes)', value: 'Flowww' }
];
r = run(clinica, { 'c-sin': 24, 'c-msj': 20, 'c-imp': 1200, 'c-eur': '621.600 €' },
        { 'data-asunto': 'Clínica', 'data-origen': 'la landing de clínicas' });
assert.ok(r.posted, 'clínicas: no ha enviado');
assert.strictEqual(r.sent.subject, 'Clínica — Clínica Luz — Este mes');
assert.match(r.sent.message, /Tu papel en la clínica: Soy el dueño o la dueña/);
assert.match(r.sent.message, /Lo que se escapa al año: 621\.600 €/);
assert.match(r.sent.message, /Enviado desde la landing de clínicas/);

console.log('formularios de las landings: ok');

/* con data-gracias, al enviarse bien salta a la página de gracias */
global.location = { search: '', href: '' };
run(academia, {}, Object.assign({ 'data-gracias': '/gracias-academias/' }, attrsAcad));
setImmediate(() => assert.strictEqual(global.location.href, '/gracias-academias/', 'no salta a la página de gracias'));
