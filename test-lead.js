#!/usr/bin/env node
/* Comprueba el formulario de la landing de clínicas: que no deja enviar sin los campos de
   cualificación y que el correo que llega lleva papel, plazo y la cifra. Uso: node test-lead.js */
const assert = require('assert');
const fs = require('fs');

const src = fs.readFileSync(__dirname + '/index.html', 'utf8')
  .match(/function initLead\(\)\{[\s\S]*?\n\}\n/)[0];

/* DOM mínimo: solo los ids que toca initLead */
function build(vals) {
  const el = {};
  const mk = (id, v) => (el[id] = {
    id, value: v === undefined ? '' : String(v), textContent: String(v === undefined ? '—' : v),
    focused: false, hidden: false, disabled: false, href: '',
    focus() { this.focused = true; }, checkValidity() { return /.+@.+\..+/.test(this.value); },
    scrollIntoView() {}
  });
  ['l-name','l-clinic','l-tel','l-mail','l-role','l-when','l-soft'].forEach(k => mk(k, vals[k]));
  ['c-sin','c-msj','c-imp'].forEach(k => mk(k, vals[k]));
  mk('c-eur', vals['c-eur']);
  mk('l-submit', ''); el['l-submit'].textContent = 'Enviar';
  mk('l-result', ''); mk('l-msg', ''); mk('l-mailto', '');
  const form = { id: 'lead', onsubmit: null };
  el['lead'] = form;
  return { el, form };
}

function run(vals) {
  const { el, form } = build(vals);
  const sent = {};
  global.document = { getElementById: id => el[id] || null };
  global.reduce = false;
  global.FormData = class { constructor() {} append(k, v) { sent[k] = v; } };
  let posted = false;
  global.fetch = () => { posted = true; return Promise.resolve({ json: () => ({ success: true }) }); };
  new Function(src + 'return initLead;')()();
  form.onsubmit({ preventDefault() {} });
  return { el, sent, posted };
}

const completo = {
  'l-name': 'Ana', 'l-clinic': 'Clínica Sol', 'l-tel': '656905649', 'l-mail': 'ana@sol.es',
  'l-role': 'Soy el dueño o la dueña', 'l-when': 'Este mes', 'l-soft': 'Flowww',
  'c-sin': 24, 'c-msj': 20, 'c-imp': 1200, 'c-eur': '621.600 €'
};

/* 1. envío completo: va a Web3Forms y el asunto permite triar por plazo */
let r = run(completo);
assert.ok(r.posted, 'no ha enviado con todos los campos');
assert.strictEqual(r.sent.subject, 'Clínica — Clínica Sol — Este mes');
assert.match(r.sent.message, /Papel en la clínica: Soy el dueño o la dueña/);
assert.match(r.sent.message, /Cuándo lo quiere funcionando: Este mes/);
assert.match(r.sent.message, /Programa de gestión: Flowww/);
assert.match(r.sent.message, /Lo que se escapa al año: 621\.600 €/);
assert.strictEqual(r.sent.replyto, 'ana@sol.es');

/* 2. los campos de cualificación son obligatorios y no se envía nada sin ellos */
for (const falta of ['l-role', 'l-when']) {
  const v = Object.assign({}, completo); v[falta] = '';
  r = run(v);
  assert.ok(!r.posted, 'ha enviado sin ' + falta);
  assert.ok(r.el[falta].focused, 'no ha puesto el foco en ' + falta);
}

/* 3. el programa de gestión es opcional */
r = run(Object.assign({}, completo, { 'l-soft': '' }));
assert.ok(r.posted, 'el programa de gestión no debería ser obligatorio');
assert.match(r.sent.message, /Programa de gestión: —/);

/* 4. siguen validándose los campos de contacto */
r = run(Object.assign({}, completo, { 'l-tel': '12345' }));
assert.ok(!r.posted && r.el['l-tel'].focused, 'ha aceptado un teléfono corto');
r = run(Object.assign({}, completo, { 'l-mail': 'ana' }));
assert.ok(!r.posted && r.el['l-mail'].focused, 'ha aceptado un correo inválido');

console.log('formulario de clínicas: ok');
