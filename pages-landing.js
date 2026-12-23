/* Calibra — páginas de los anuncios (campus, asistente, webs, desarrollo y sus gracias).
   El texto vive en pages-extra.js; aquí se reparte en bandas a todo el ancho con el diseño de la portada.
   La usan build-static.js y el navegador (index.html). Los estilos están en landing.css. */
(function(){
'use strict';
var A = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
var OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>';
var K = '/media/kolpu/';
function chip(c, icon, b, t){ return '<div class="lp-chip ' + c + '"><i>' + icon + '</i><span><b>' + b + '</b>' + (t ? '<small>' + t + '</small>' : '') + '</span></div>'; }
function ventana(s, c){ return '<div class="lp-win ' + c + '"><u></u><img src="' + (s ? '/ejemplos/' + s + '/portada.jpg' : '/marca/portada-web.jpg') + '" width="800" height="538" alt=""></div>'; }
var ROBOT = '<img class="lp-robot" src="' + K + 'robot-calibra.webp" width="1640" height="2000" alt="">';

/* Lo propio de cada página: la palabra gigante, la figura de la cabecera y la pantalla que acompaña a «Qué montamos». */
var CFG = {
  'campus-academias': { palabra:'CAMPUS', cta:'Quiero mi campus', viz:'campus', chips:
    chip('a', OK, 'Clase del martes', 'Colocada en su grupo') + chip('b', '+', 'Alta automática', 'Entra el mismo día') + chip('c', OK, 'Test corregido') },
  'gracias-academias': { palabra:'RECIBIDA', viz:'campus', chips: chip('a', OK, 'Solicitud recibida', 'Te llamamos hoy') },
  'asistente-despachos': { palabra:'ASISTENTE', cta:'Quiero mi asistente', viz:'chat', figura:
    '<div class="lp-bot"><img src="' + K + 'robot-atencion.svg" width="640" height="720" alt=""></div>', chips:
    chip('a', '20:14', 'Consulta nueva', '¿Qué papeles necesito?') + chip('b', OK, 'Respuesta escrita', 'Con tu carta y tus documentos') + chip('c', OK, 'La apruebas tú') },
  'gracias-asistente': { palabra:'RECIBIDA', viz:'chat', figura:'<div class="lp-bot"><img src="' + K + 'robot-atencion.svg" width="640" height="720" alt=""></div>', chips: chip('a', OK, 'Solicitud recibida', 'Te llamamos hoy') },
  'webs-a-precio-cerrado': { palabra:'TU WEB', cta:'Quiero mi web', figura:
    '<div class="lp-fan">' + ventana('talo', 'l') + ventana('nacar', 'r') + ventana('', 'm') + '</div>' },
  'gracias-webs': { palabra:'RECIBIDA', figura:'<div class="lp-fan">' + ventana('talo', 'l') + ventana('nacar', 'r') + ventana('', 'm') + '</div>' },
  'desarrollo-a-medida': { palabra:'A MEDIDA', cta:'Pedir presupuesto', viz:'panel', figura:ROBOT, chips:
    chip('a', OK, 'Entrega 1 lista', 'Ya la puedes usar') + chip('b', '+', 'Tus programas', 'Conectados entre sí') + chip('c', OK, 'El código es tuyo') },
  'gracias-desarrollo': { palabra:'RECIBIDA', viz:'panel', figura:ROBOT, chips: chip('a', OK, 'Solicitud recibida', 'Te llamamos hoy') }
};

function todo(re, s, f){ var r = [], m; while((m = re.exec(s))) r.push(f(m)); return r; }
function uno(re, s){ var m = re.exec(s); return m ? m[1] : ''; }
function boton(t, c){ return t ? '<a class="lp-btn ' + (c || '') + '" href="#plan">' + t + '<i>' + A + '</i></a>' : ''; }
function limpia(v){ return v.replace(/ style="[^"]*"/, ''); }

/* Adornos de las tarjetas: aro, esferas, tubos y onda, los mismos que en la portada. */
var ADORNO = ['<s class="aro"></s>', '<s class="esf e1"></s><s class="esf e2"></s><s class="esf e3"></s>', '<s class="tubo t1"></s><s class="tubo t2"></s><s class="tubo t3"></s>',
  '<svg class="onda" viewBox="0 0 400 120" preserveAspectRatio="xMidYMid slice"><path d="M-10 92C20 92 20 32 50 32S80 92 110 92 140 32 170 32 200 92 230 92 260 32 290 32 320 92 350 92 380 32 410 32"/></svg>'];

function cabeza(s, extra){ return '<div class="lp-cab"><h2' + (s.id ? ' id="' + s.id + '"' : '') + ' data-rv="clip">' + s.h + '</h2>' + (s.p.length ? '<div>' + s.p.map(function(p){ return '<p>' + p + '</p>'; }).join('') + '</div>' : '') + (extra || '') + '</div>'; }
function banda(c, html, id){ return '<section class="lp-s ' + c + '"' + (id ? ' id="' + id + '"' : '') + '><div class="lp-w">' + html + '</div></section>'; }
function pie(s){ return (s.disc ? '<p class="lp-disc">' + s.disc + '</p>' : '') + (s.cta ? '<div class="lp-fin">' + boton(s.cta) + '</div>' : ''); }

/* Una sección por cada <h2>, con lo que lleva dentro. */
function leer(trozo){
  var s = { h: uno(/<h2[^>]*>([\s\S]*?)<\/h2>/, trozo), id: uno(/<h2 id="([^"]+)"/, trozo) };
  s.form = uno(/(<form[\s\S]*?<\/form>[\s\S]*?<\/div><\/div>)/, trozo);
  s.faq = uno(/(<div class="faq">[\s\S]*?<\/details><\/div>)/, trozo);
  s.video = uno(/(<video[\s\S]*?<\/video>)/, trozo);
  s.zip = uno(/(<a class="btn btn-pri" href="[^#"][^>]*download>[\s\S]*?<\/a>)/, trozo);
  s.fuera = uno(/<a class="btn btn-pri" (href="https:[^>]*>[^<]*)<\/a>/, trozo);
  s.cta = s.form ? '' : uno(/<a class="btn btn-pri" href="#plan">([^<]+)<\/a>/, trozo);
  s.disc = s.form ? '' : uno(/<p class="disc"[^>]*>([\s\S]*?)<\/p>/, trozo);
  s.cards = todo(/<div class="card"><span class="k">([\s\S]*?)<\/span><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/div>/g, trozo, function(m){ return [m[1], m[2], m[3]]; });
  s.webs = todo(/<a class="card" href="([^"]+)"[^>]*><img src="([^"]+)"[^>]*alt="([^"]*)"[^>]*><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/a>/g, trozo, function(m){ return m.slice(1); });
  s.li = todo(/<li>([\s\S]*?)<\/li>/g, trozo, function(m){ return m[1]; });
  s.th = todo(/<th>([\s\S]*?)<\/th>/g, trozo, function(m){ return m[1]; });
  s.tr = todo(/<tr>(<td>[\s\S]*?)<\/tr>/g, trozo, function(m){ return todo(/<td>([\s\S]*?)<\/td>/g, m[1], function(c){ return c[1]; }); });
  s.p = (s.form ? trozo.split('<div style="max-width')[0] : trozo.replace(s.faq, '').replace(/<div class="cards"[\s\S]*?(<\/div><\/div>|<\/a><\/div>)/, '')).match(/<p>[\s\S]*?<\/p>/g) || [];
  s.p = s.p.map(function(p){ return p.slice(3, -4); });
  return s;
}

function tarjetas(s, base){
  return '<ol class="lp-cards n' + s.cards.length + '">' + s.cards.map(function(c, i){
    var num = String(i + 1).length < 2 ? '0' + (i + 1) : i + 1, k = /^(\d+|Síntoma \d+)$/.test(c[0]) ? '' : c[0];
    return '<li class="lp-card f' + ((i + base) % 4) + '" data-rv="scale" data-d="' + (i + 1) + '">' + ADORNO[(i + base) % 4] + (k ? '<span class="k">' + k + '</span>' : '<span class="num" aria-hidden="true">' + num + '</span>') + '<h3>' + c[1] + '</h3><p>' + c[2] + '</p></li>'; }).join('') + '</ol>';
}
function packs(s, c){
  return '<div class="lp-packs">' + s.cards.map(function(c, i){
    var n = c[1].split(' · '), t = c[2].split('</b> '), d = t[1].split('. ');
    return '<article class="lp-pack p' + i + '" data-rv="scale" data-d="' + (i + 1) + '"><h3>' + n[0] + '</h3><p class="eur">' + n[1].replace(' €', '<span> €</span>') + '</p><p class="mes">' + t[0] + '</b></p><ul>' +
      d.map(function(x){ return '<li>' + OK + '<span>' + x.replace(/\.$/, '') + '</span></li>'; }).join('') + '</ul>' + (c.cta ? '<a class="lp-btn neg" href="#plan">Quiero mi web<i>' + A + '</i></a>' : '') + '</article>'; }).join('') + '</div>';
}

function seccion(s, c){
  var viz = window.VIZ || {};
  if(s.faq) return banda('neg preguntas', '<div class="lp-faq"><h2>' + s.h + '</h2>' + s.faq + '</div>');
  if(s.fuera) return banda('cla hora', '<div class="lp-dos"><h2 data-rv="clip">' + s.h + '</h2><div>' + s.p.map(function(p){ return '<p>' + p + '</p>'; }).join('') + '<a class="lp-btn neg" ' + s.fuera + '<i>' + A + '</i></a></div></div>');
  if(s.webs.length) return banda('neg ejemplos', cabeza(s) + '<div class="lp-webs">' + s.webs.map(function(w, j){
    return '<a class="card lp-web" href="' + w[0] + '" target="_blank" rel="noopener" data-rv="scale" data-d="' + (j + 1) + '"><div class="lp-win"><u></u><img src="' + w[1] + '" width="800" height="538" loading="lazy" alt="' + w[2] + '"></div><h3>' + w[3] + '</h3><i>' + A + '</i><p>' + w[4] + '</p></a>'; }).join('') + '</div>' + pie(s));
  if(s.cards.length && /€/.test(s.cards[0][1])) return banda('cla packs', cabeza(s) + packs(s, c) + pie(s));
  if(s.cards.length === 4) return banda('pla', '<svg class="lp-onda" viewBox="0 0 400 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-10 92C20 92 20 32 50 32S80 92 110 92 140 32 170 32 200 92 230 92 260 32 290 32 320 92 350 92 380 32 410 32"/></svg>' + cabeza(s) + tarjetas(s, 0) + pie(s));
  if(s.cards.length) return banda('neg', cabeza(s) + tarjetas(s, 1) + pie(s));
  if(s.tr.length && s.th.length === 3 && /^\d$/.test(s.tr[0][0])) return banda('neg', cabeza(s) + '<div class="lp-sem">' + s.tr.map(function(r, j){
    return '<article data-rv="scale" data-d="' + (j + 1) + '"><span class="num" aria-hidden="true">' + r[0] + '</span><h3>Semana ' + r[0] + '</h3><dl><div><dt>' + s.th[1] + '</dt><dd>' + r[1] + '</dd></div><div><dt>' + s.th[2] + '</dt><dd>' + r[2] + '</dd></div></dl></article>'; }).join('') + '</div>' + pie(s));
  if(s.tr.length) return banda('neg', cabeza(s) + '<div class="lp-vs" role="table"><div role="row" class="th"><span role="columnheader"></span><span role="columnheader">' + s.th[1] + '</span><span role="columnheader">' + s.th[2] + '</span></div>' + s.tr.map(function(r){
    return '<div role="row"><span role="rowheader">' + r[0] + '</span><span role="cell" data-t="' + s.th[1] + '">' + r[1] + '</span><span role="cell" data-t="' + s.th[2] + '">' + r[2] + '</span></div>'; }).join('') + '</div>' + pie(s));
  if(s.video) return banda('neg recorrido', '<div class="lp-dos">' + cabeza(s) + '<div class="lp-tele">' + limpia(s.video) + '</div></div>');
  var grande = c.viz && viz[c.viz] && !c.usado && s.li.length > 4; if(grande) c.usado = true;
  if(s.li.length) return banda(c.tono === 'cla' ? 'pla' : 'cla', cabeza(s) + '<ul class="lp-bento' + (grande ? ' con' : '') + ' l' + s.li.length + '">' +
    (grande ? '<li class="lp-viz" aria-hidden="true"><div class="vz">' + viz[c.viz] + '</div></li>' : '') +
    s.li.map(function(t){ return '<li><i>' + OK + '</i><span>' + t + '</span></li>'; }).join('') + '</ul>' + pie(s));
  return banda('mor', '<h2 data-rv="clip">' + s.h + '</h2>' + s.p.map(function(p){ return '<p>' + p + '</p>'; }).join('') + (s.zip ? '<p class="lp-zip">' + s.zip.replace('btn btn-pri', 'btn lp-btn neg').replace('</a>', '<i>' + A + '</i></a>') + '</p>' : ''));
}

window.LANDING = function(p, route){
  var base = CFG[route]; if(!base) return '';
  var c = {}; for(var k in base) c[k] = base[k];
  var trozos = p.html.split(/(?=<h2)/), ini = trozos[0], s0 = leer(ini);
  var lead = uno(/<p class="lead">([\s\S]*?)<\/p>/, ini), sellos = todo(/<span><i><\/i><span>([\s\S]*?)<\/span><\/span>/g, ini, function(m){ return m[1]; });
  var hero = '<section class="hero lp-hero"><header class="lp-top"><div class="lp-w"><a class="brand" href="/" aria-label="Calibra, ir al inicio"><svg viewBox="0 0 1274.26 264"><use href="#logo-lockup"/></svg></a>' + boton(c.cta, 'mini') + '</div></header>' +
    '<div class="lp-w lp-in"><svg class="lp-palabra" viewBox="0 0 5924 770" aria-hidden="true"><text x="0" y="760" textLength="5924" lengthAdjust="spacingAndGlyphs">' + c.palabra + '</text></svg>' +
    '<div class="lp-txt"><h1>' + p.h1 + '</h1>' + boton(c.cta) + '</div>' +
    '<div class="lp-fig' + (s0.video ? ' vid' : c.figura === ROBOT ? ' rob' : '') + '">' + (s0.video ? '<div class="lp-tele">' + limpia(s0.video) + '</div>' : (c.figura || '')) + '<div aria-hidden="true">' + (c.chips || '') + '</div></div>' +
    '<div class="lp-lado"><p>' + (p.sub || '') + '</p>' + (sellos.length ? '<ul>' + sellos.map(function(t){ return '<li><i>' + OK + '</i>' + t + '</li>'; }).join('') + '</ul>' : '') + '</div></div></section>';
  var out = hero;
  if(lead) out += banda('cla lead', '<div class="lp-dos"><p class="lp-gran" data-rv="">' + uno(/<b>([\s\S]*?)<\/b>/, lead) + '</p><div><p>' + lead.replace(/<b>[\s\S]*?<\/b>/, '').trim().replace(/^./, function(x){ return x.toUpperCase(); }) + '</p>' + boton(c.cta) + (s0.disc ? '<p class="lp-disc">' + s0.disc + '</p>' : '') + '</div></div>');
  if(s0.cards.length) out += banda('pla', tarjetas(s0, 0));
  var ss = trozos.slice(1).map(leer), f = null, q = null, i;
  for(i = 0; i < ss.length; i++){ if(ss[i].form) f = ss[i]; else if(ss[i].faq && /<form/.test(p.html)) q = ss[i]; else { var b = seccion(ss[i], c); c.tono = uno(/class="lp-s (\w+)/, b); out += b; } }
  if(f) out += '<section class="lp-s neg lp-cierre"><div class="lp-w"><div class="lp-faq"><h2>' + q.h + '</h2>' + q.faq + '</div><div class="lp-plan" id="plan"><h2>' + f.h + '</h2><p>' + f.p.join(' ') + '</p><div>' + f.form.replace(/<button class="btn btn-pri"([^>]*)>([^<]*)<\/button>/, '<button class="lp-btn neg"$1>$2</button>') + '</div></div></section>';
  return out + '<section class="lp-s neg lp-marca" aria-hidden="true"><div class="lp-w"><svg class="lp-raya" viewBox="0 0 1352 40" preserveAspectRatio="none"><path d="M0 1H760L820 34H1352"/></svg><svg class="lp-palabra" viewBox="0 0 5924 770"><text x="0" y="760" textLength="5924" lengthAdjust="spacingAndGlyphs">CALIBRA</text></svg></div></section>';
};
})();
