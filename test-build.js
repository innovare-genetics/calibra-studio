#!/usr/bin/env node
/* Comprueba el sitio generado. Uso: node build-static.js && node test-build.js */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const DIST = path.join(__dirname, 'dist');

const movidas = fs.readFileSync(path.join(__dirname, 'plataforma.txt'), 'utf8').split('\n').filter(Boolean);
const pages = [];
(function walk(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    if (f.isDirectory()) { if (f.name !== 'ejemplos') walk(path.join(d, f.name)); }
    else if (f.name === 'index.html' && ![...movidas, 'servicios/formacion-ia/'].includes(path.relative(DIST, d) + '/')) pages.push(path.join(d, f.name));
  }
})(DIST);
assert(pages.length >= 42, 'faltan páginas: ' + pages.length);
for (const r of movidas) assert(fs.readFileSync(path.join(DIST, r, 'index.html'), 'utf8').includes('url=https://platform.calibraautomation.com/' + r + '"'), r + ': no redirige a la plataforma');
assert(fs.readFileSync(path.join(DIST, 'index.html'), 'utf8').includes('(via|ref)='), 'la portada no reenvía los enlaces de socios a la plataforma');

/* Regla de la web: sin precios propios ni auditoría de pago.
   Importes en euros solo en las ayudas públicas del Kit Digital y en la pregunta de inversión de los formularios de academias y del asistente, y en la página de webs a precio cerrado. */
const CON_EUROS = ['kit-digital', 'campus-academias', 'asistente-despachos', 'webs-a-precio-cerrado', 'gracias-webs'];
const PROHIBIDO = /precio cerrado, 8 días|se cobra|cobráis|se descuenta|Reservar auditoría|Reservar diagnóstico|diagnóstico exprés/i;
const FUNNEL = ['campus-academias', 'gracias-academias', 'calculadora-clinicas', 'asistente-despachos', 'gracias-asistente', 'desarrollo-a-medida', 'gracias-desarrollo', 'webs-a-precio-cerrado', 'gracias-webs']; // landings de anuncios, con su propio texto

for (const file of pages) {
  const route = path.relative(DIST, path.dirname(file)) || 'home';
  const html = fs.readFileSync(file, 'utf8');
  if (!CON_EUROS.includes(route)) assert(!html.includes('€'), route + ': hay un importe en euros');
  if (!FUNNEL.includes(route)) assert(!PROHIBIDO.test(html), route + ': queda texto de auditoría de pago: ' + (html.match(PROHIBIDO) || [])[0]);

  const ld = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  const tipos = ld['@graph'].map(n => n['@type']);
  assert(tipos.includes('Organization'), route + ': falta Organization');
  const conFecha = ld['@graph'].find(n => n.dateModified);
  assert(conFecha && /^\d{4}-\d{2}-\d{2}$/.test(conFecha.datePublished), route + ': faltan fechas');
  for (const a of ld['@graph'].filter(n => n['@type'] === 'Article')) assert(a.author && a.author.name, route + ': artículo sin autor');
  assert(!JSON.stringify(ld).includes('linkedin.com/in/') && !html.includes('Nuria'), route + ': aparece una persona en vez de la sociedad titular');

  for (const t of ['twitter:title', 'twitter:description', 'twitter:image']) assert(html.includes(`name="${t}"`), route + ': falta ' + t);
  assert(html.includes('type="text/markdown"'), route + ': no anuncia la copia en Markdown');
  const md = fs.readFileSync(path.join(path.dirname(file), 'index.md'), 'utf8');
  assert(md.length > 200 && !/<\/?[a-z][a-z0-9]*[ >]/i.test(md), route + ': la copia en Markdown está vacía o lleva HTML');
}
assert(/Content-Signal:/.test(fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8')), 'robots.txt sin Content-Signal');
assert(fs.readFileSync(path.join(DIST, 'aviso-legal', 'index.html'), 'utf8').includes('B32616872'), 'el aviso legal no lleva el NIF del titular');
/* Páginas interiores: las tres páginas nuevas existen, todas llevan la cabecera nueva salvo las de anuncios, y ninguna pantalla de ejemplo va rotulada como ilustrativa. */
for (const r of ['servicios/diseno-web', 'servicios/campus-online', 'sectores/academias']) assert(fs.existsSync(path.join(DIST, r, 'index.html')), 'falta la página ' + r);
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8'), route = path.relative(DIST, path.dirname(file));
  assert(!/ilustrativ/i.test(html), route + ': una pantalla de ejemplo va rotulada como ilustrativa');
  if (route && !FUNNEL.includes(route)) assert(html.includes('class="ph') && html.includes('id="kit-css"'), route + ': no usa la plantilla nueva');
  assert(!html.includes('{{VIZ:'), route + ': quedó una pantalla sin resolver');
}

/* Los botones de los anuncios bajan a #plan: el router solo atiende las rutas #/…, o la página se cambiaría por «no encontrada». */
const app = fs.readFileSync(path.join(DIST, 'app.js'), 'utf8');
assert(app.includes("if(location.hash.indexOf('#/')===0)") && /hashchange',function\(\)\{ if\(!location\.hash\|\|/.test(app), 'el router vuelve a tratar #plan como una ruta');
for (const r of FUNNEL.filter(f => f !== 'calculadora-clinicas')) {
  const h = fs.readFileSync(path.join(DIST, r, 'index.html'), 'utf8');
  assert(h.includes('class="hero lp-hero"') && h.includes('class="landing lp"'), r + ': no lleva el diseño de los anuncios');
  if (!r.startsWith('gracias')) assert(h.includes('id="plan"') && h.includes('id="lead"') && (h.match(/<details/g) || []).length > 4, r + ': falta el formulario o las preguntas');
  /* las de gracias llevan su vídeo, las preguntas, la descarga y el WhatsApp, y todo lo que enlazan existe */
  else {
    assert(h.includes('<video') && (h.match(/<details/g) || []).length > 4 && h.includes('wa.me/34605039300') && !h.includes('href="#plan"'), r + ': página de gracias incompleta');
    for (const m of h.matchAll(/(?:src|href)="(\/(?:media|marca)\/[^"#]+)/g)) assert(fs.existsSync(path.join(DIST, m[1])), r + ': falta ' + m[1]);
  }
}

/* Portada (home.html): robot 3D con su librería y su imagen, formulario conectado, datos del titular, sin restos de la plantilla ni plazos. */
const home = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
assert(fs.existsSync(path.join(DIST, 'vendor', 'three.module.min.js')) && fs.existsSync(path.join(DIST, 'media', 'kolpu', 'robot-calibra.webp')), 'falta el robot de la portada o su librería');
for (const f of home.match(/media\/kolpu\/[a-z0-9-]+\.webp/g)) assert(fs.existsSync(path.join(DIST, f)), 'falta la imagen ' + f);
assert(home.includes('id="k-form"') && home.includes('name="access_key"') && home.includes('api.web3forms.com'), 'el formulario de la portada no envía');
assert(home.includes('B32616872') && home.includes('Calle Azafranal 17'), 'la portada no lleva los datos del titular');
/* Una sola clave de Web3Forms en toda la web: la de la portada va escrita en home.html y tiene que ser la misma que la del resto de formularios. */
const claves = new Set();
(function claveDe(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const f = path.join(dir, e.name); if (e.isDirectory()) claveDe(f); else if (/\.(html|js)$/.test(e.name)) for (const m of fs.readFileSync(f, 'utf8').matchAll(/name=\\?"access_key\\?" value=\\?"([0-9a-f-]{36})/g)) claves.add(m[1]); } })(DIST);
assert(claves.size === 1, 'hay formularios con claves de Web3Forms distintas: ' + [...claves].join(', '));
assert(!/kolpusites|kortex|Semanas \d|\d semanas|30 minutos|\[email@/i.test(home), 'quedan restos de la plantilla o plazos en la portada: ' + (home.match(/kolpusites|kortex|Semanas \d|\d semanas|30 minutos|\[email@/i) || [])[0]);
assert(JSON.parse(home.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'].some(n => n['@type'] === 'FAQPage'), 'la portada no lleva FAQPage');
/* Webs de ejemplo: fuera de buscadores, rotuladas como ejemplo y sin llamadas a otros servidores. */
for (const m of fs.readFileSync(path.join(DIST, 'webs-a-precio-cerrado', 'index.html'), 'utf8').matchAll(/href="\/ejemplos\/([a-z]+)\/"/g)) {
  const ej = fs.readFileSync(path.join(DIST, 'ejemplos', m[1], 'index.html'), 'utf8');
  assert(ej.includes('content="noindex"') && ej.includes('Ejemplo de diseño') && !/(src|href)="https?:/.test(ej), m[1] + ': ejemplo sin rotular, indexable o con recursos externos');
  assert(fs.existsSync(path.join(DIST, 'ejemplos', m[1], 'portada.jpg')), m[1] + ': falta la portada');
}
/* La formación bonificable ya no se ofrece: su dirección antigua lleva a Soluciones y nadie la enlaza. */
assert(/http-equiv="refresh" content="0; url=[^"]*\/servicios\/"/.test(fs.readFileSync(path.join(DIST, 'servicios', 'formacion-ia', 'index.html'), 'utf8')), 'la página de formación no redirige');
for (const f of ['index.html', 'servicios/index.html', 'servicios/campus-online/index.html', 'llms.txt', 'sitemap.xml']) assert(!/formacion-ia|bonificable|fundae/i.test(fs.readFileSync(path.join(DIST, f), 'utf8')), f + ': sigue ofreciendo la formación');
console.log('sitio generado: ok (' + pages.length + ' páginas)');
