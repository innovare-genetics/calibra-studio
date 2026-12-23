#!/usr/bin/env node
/* ============================================================================
   Calibra — generador estático
   ----------------------------------------------------------------------------
   Convierte la web de una sola página en HTML reales, uno por ruta. ESTE PASO
   ES EL QUE HACE QUE LA WEB INDEXE: Googlebot renderiza JavaScript, pero los
   rastreadores de IA (GPTBot, ClaudeBot, PerplexityBot) lo hacen mucho peor o
   directamente no lo hacen. Sin este paso, tienes 35 páginas que solo existen
   para quien ya está dentro.

   Uso:
     node build-static.js                → genera ./dist
     node build-static.js --dominio https://www.calibraautomation.com

   Después sube ./dist a tu hosting. Funciona en cualquier sitio estático
   (Netlify, Vercel, Cloudflare Pages, S3, un Apache de toda la vida).
   ============================================================================ */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const args = process.argv.slice(2);
const di = args.indexOf('--dominio');
const DOMAIN = (di > -1 && args[di + 1] ? args[di + 1] : 'https://www.calibraautomation.com').replace(/\/$/, '');
const SRC = __dirname;
const OUT = path.join(SRC, 'dist');
const PLATAFORMA = 'https://platform.calibraautomation.com/'; // la web de producto vivía en este dominio
const TODAY = new Date().toISOString().slice(0, 10);

/* Fechas reales, no la del build: REVISADO se cambia a mano cuando se revisa el contenido. */
const REVISADO = '2026-12-22';
/* Fecha de publicación de cada página (primer commit). Las páginas nuevas se apuntan aquí. */
const PUBLICADO = {
  'campus-academias': '2026-12-02', 'calculadora-clinicas': '2026-11-23', 'gracias-academias': '2026-12-23',
  'asistente-despachos': '2026-12-22', 'gracias-asistente': '2026-12-23', 'desarrollo-a-medida': '2026-12-22', 'gracias-desarrollo': '2026-12-23',
  'webs-a-precio-cerrado': '2026-12-22', 'gracias-webs': '2026-12-23',
  'servicios/software-a-medida': '2026-12-21'
};
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const isoEs = s => { const m = /(\d{1,2}) de (\w+) de (\d{4})/.exec(s); return `${m[3]}-${String(MESES.indexOf(m[2]) + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}`; };
const fechaEs = iso => { const [y, m, d] = iso.split('-'); return `${+d} de ${MESES[+m - 1]} de ${y}`; };
const pubDate = (route, p) => p.date ? isoEs(p.date) : (PUBLICADO[route] || '2026-11-01');

/* Copia en Markdown de cada página, para agentes de IA. Se anuncia en el <head>
   con <link rel="alternate" type="text/markdown">.
   shortcut: conversor por expresiones regulares, vale para el HTML sencillo de estas páginas;
   si se añaden tablas anidadas o código, cambiar a una librería. */
const toMd = html => html
  .replace(/<(script|style|svg|form|canvas)[\s\S]*?<\/\1>/g, '')
  .replace(/<a class="(card|post)"/g, '\n- <a ')
  .replace(/<h([1-4])[^>]*>([\s\S]*?)<\/h\1>/g, (_, n, t) => `\n\n${'#'.repeat(+n)} ${t}\n\n`)
  .replace(/<summary[^>]*>([\s\S]*?)<\/summary>/g, '\n\n### $1\n\n')
  .replace(/<a [^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (_, h, t) =>
    `[${t.replace(/<[^>]+>/g, ' ').replace(/[#\s]+/g, ' ').trim()}](${h.startsWith('/') ? DOMAIN + h : h})`)
  .replace(/<li[^>]*>/g, '\n- ')
  .replace(/<\/t[dh]>\s*<t[dh][^>]*>/g, ' | ')
  .replace(/<\/(p|div|tr|ul|ol|table|section|details)>/g, '\n\n')
  .replace(/<(b|strong)>([\s\S]*?)<\/\1>/g, '**$2**')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
  .replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';

/* ---------- 1. cargar el contenido de las páginas ---------- */
const sandbox = { window: {}, document: { querySelectorAll: () => [], getElementById: () => null } };
sandbox.window.PAGES = {};
vm.createContext(sandbox);
for (const f of ['pages-viz.js', 'pages-core.js', 'pages-blog.js', 'pages-legal.js', 'pages-id.js', 'pages-extra.js', 'pages-landing.js']) {
  vm.runInContext(fs.readFileSync(path.join(SRC, f), 'utf8'), sandbox, { filename: f });
}
const PAGES = sandbox.window.PAGES;
const FRAG = sandbox.window.FRAG;
const landingCss = fs.readFileSync(path.join(SRC, 'landing.css'), 'utf8');

/* ---------- 2. trocear index.html ---------- */
const index = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
const head = index.slice(0, index.indexOf('<svg xmlns')).trim();          // title, fuentes y estilos
const sprite = index.slice(index.indexOf('<svg xmlns'), index.indexOf('<a class="skip"'));
const chrome = index.slice(index.indexOf('<a class="skip"'), index.indexOf('<main id="app">'));
const footer = index.slice(index.indexOf('</main>') + 7, index.indexOf('<script src='));
const scripts = index.slice(index.indexOf('<script src='));

/* ---------- 3. helpers de render (espejo de los del router) ---------- */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const url = r => DOMAIN + (r === 'home' ? '/' : '/' + r + '/');

function crumbHtml(p) {
  let h = '<div class="crumb"><a href="/">Inicio</a>';
  (p.crumb || []).forEach(c => { h += `<i>/</i><a href="/${c[1]}/">${c[0]}</a>`; });
  return h + `<i>/</i><span>${p.h1}</span></div>`;
}
function relHtml(list) {
  if (!list || !list.length) return '';
  let h = '<div class="rel"><span class="lab">Seguir leyendo</span><div class="rel-grid">';
  list.forEach(r => { if (PAGES[r]) h += `<a href="/${r}/">${PAGES[r].h1}</a>`; });
  return h + '</div></div>';
}
const ctaHtml = () =>
  '<div class="band"><span class="lab">Siguiente paso</span>' +
  '<h2 style="margin-top:12px">¿Hablamos de tu proyecto?</h2>' +
  '<p>Cuéntanos qué necesitas y te respondemos el mismo día laborable.</p>' +
  '<div class="hero-cta"><a class="btn btn-pri" href="/contacto/">Cuéntanos tu proyecto</a>' +
  '<a class="btn btn-sec" href="/servicios/">Ver soluciones</a></div></div>';

/* rutas internas: de #/x (SPA) a /x/ (estático) */
const fixLinks = html => html
  .replace(/href="#\/([^"]*)"/g, (_, r) => `href="/${r}${r && !r.endsWith('/') ? '/' : ''}"`)
  .replace(/href="#\/"/g, 'href="/"');

function jsonLd(route, p) {
  const pub = pubDate(route, p);
  const org = {
    '@type': 'Organization', '@id': DOMAIN + '/#org', name: 'Calibra',
    url: DOMAIN + '/', logo: DOMAIN + '/marca/calibra-isotipo-gradient-512.png',
    email: 'info@calibraautomation.com', areaServed: 'ES',
    legalName: 'EIC CALIBRA, S.L.U.', taxID: 'B32616872',
    address: { '@type': 'PostalAddress', streetAddress: 'Calle Azafranal 17', postalCode: '37001', addressLocality: 'Salamanca', addressCountry: 'ES' },
    description: 'Empresa de desarrollo de inteligencia artificial a medida: asistentes y agentes de IA, automatización de procesos y documentos, software a medida, campus online y formación para equipos. Datos en la UE.'
  };
  const g = [org, { '@type': 'WebSite', '@id': DOMAIN + '/#web', name: 'Calibra', url: DOMAIN + '/', inLanguage: 'es-ES', publisher: { '@id': org['@id'] } }];
  if (p.type === 'article') {
    g.push({
      '@type': 'Article', headline: p.h1, description: p.d,
      datePublished: pub, dateModified: REVISADO,
      author: { '@type': 'Organization', '@id': org['@id'], name: 'Calibra', url: DOMAIN + '/' },
      publisher: { '@id': org['@id'] }, image: DOMAIN + '/marca/og-image-1200x630.png',
      mainEntityOfPage: url(route), inLanguage: 'es-ES'
    });
  } else {
    g.push({
      '@type': 'WebPage', '@id': url(route) + '#page', url: url(route), name: p.t, description: p.d,
      datePublished: pub, dateModified: REVISADO, isPartOf: { '@id': DOMAIN + '/#web' }, inLanguage: 'es-ES'
    });
    if (route.startsWith('servicios/')) g.push({ '@type': 'Service', name: p.h1, description: p.d, provider: { '@id': org['@id'] }, areaServed: 'ES' });
  }
  const faqs = [...(p.html || '').matchAll(/<details[^>]*><summary[^>]*>(.*?)<\/summary>\s*<p[^>]*>(.*?)<\/p>/gs)];
  if (faqs.length >= 2) {
    g.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map(m => ({
        '@type': 'Question', name: m[1].replace(/<[^>]+>/g, '').trim(),
        acceptedAnswer: { '@type': 'Answer', text: m[2].replace(/<[^>]+>/g, '').trim() }
      }))
    });
  }
  if ((p.crumb || []).length) {
    const items = [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: DOMAIN + '/' }];
    p.crumb.forEach((c, i) => items.push({ '@type': 'ListItem', position: i + 2, name: c[0], item: DOMAIN + '/' + c[1] + '/' }));
    items.push({ '@type': 'ListItem', position: items.length + 1, name: p.h1 });
    g.push({ '@type': 'BreadcrumbList', itemListElement: items });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': g });
}

/* <head> de SEO, común a todas las páginas y a la portada */
function seoHead(route, p) {
  const pub = pubDate(route, p);
  return `<title>${esc(`${p.t} | Calibra`)}</title>
<meta name="description" content="${esc(p.d)}">
<link rel="canonical" href="${url(route)}">
<meta name="robots" content="${p.noindex ? 'noindex,follow' : 'index,follow,max-snippet:-1,max-image-preview:large'}">
<meta property="og:type" content="${p.type === 'article' ? 'article' : 'website'}">
<meta property="og:title" content="${esc(p.t)}">
<meta property="og:description" content="${esc(p.d)}">
<meta property="og:url" content="${url(route)}">
<meta property="og:image" content="${DOMAIN}/marca/og-image-1200x630.png">
<meta property="og:locale" content="es_ES">
<meta property="og:site_name" content="Calibra">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.t)}">
<meta name="twitter:description" content="${esc(p.d)}">
<meta name="twitter:image" content="${DOMAIN}/marca/og-image-1200x630.png">
<meta name="author" content="Calibra">${p.type === 'article' ? `
<meta property="article:published_time" content="${pub}">
<meta property="article:modified_time" content="${REVISADO}">` : ''}
<link rel="alternate" type="text/markdown" href="${url(route)}index.md">
<link rel="icon" href="/marca/calibra-isotipo-gradient.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/marca/calibra-isotipo-gradient-512.png">
<link rel="alternate" type="application/rss+xml" title="Calibra — blog" href="${DOMAIN}/feed.xml">
<script type="application/ld+json">${jsonLd(route, p)}</script>`;
}

/* La portada es un documento propio (home.html: plantilla Kortex de Kolpu adaptada a Calibra).
   El build solo le pone el <head> de SEO, el aviso de cookies y la redirección de los enlaces antiguos /#/ruta. */
const homeDoc = fs.readFileSync(path.join(SRC, 'home.html'), 'utf8');
const ckCss = index.slice(index.indexOf('/* cookies */'), index.indexOf('/* notice */'));
const homePage = p => homeDoc
  .replace('<!--HEAD-->', seoHead('home', p) +
    '\n<script>if(/[?&](via|ref)=/.test(location.search))location.replace("' + PLATAFORMA + '"+location.search);' + // enlaces de socios de la plataforma
    'if(location.hash.indexOf("#/")===0)location.replace(location.hash.slice(1).replace(/\\/?$/,"/"))</script>' +
    '\n<style>.ckwrap{--line:rgba(255,255,255,.1);--line-2:rgba(255,255,255,.18);--ink:#F5F7F8;--ink-2:#B4BABF;--panel-2:#151824;--cyan:#25D8EE;--iris:#8B6BFF;color:#F5F7F8;font-family:Geist,Arial,sans-serif}' +
    '.ckwrap h3,.ckwrap p{margin:0}.ck-b{font-family:inherit}\n' + ckCss + '</style>')
  .replace('</body>', '<script src="consent.js"></script>\n</body>');
const soloTexto = html => (html.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, '').match(/<(h[1-3]|p|li)\b[^>]*>[\s\S]*?<\/\1>/g) || []).join('\n');

function page(route, p, bodyHtml) {
  const depth = route === 'home' ? 0 : route.split('/').length;
  const rel = depth === 0 ? '' : '../'.repeat(depth);
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${seoHead(route, p)}
${head.slice(head.indexOf('<style>')).replace(/url\(fonts\//g, 'url(/fonts/')}
<style id="kit-css">${sandbox.window.VIZ_CSS}</style>${p.landing && sandbox.window.LANDING(p, route) ? '\n<style>' + landingCss + '</style>' : ''}
<script data-entrada>${sandbox.window.VIZ_HEAD}</script>
</head>
<body${p.landing ? ` class="landing${sandbox.window.LANDING(p, route) ? ' lp' : ''}"` : ''}>
${fixLinks(sprite + chrome)}
<main id="app">
${bodyHtml}
</main>
${fixLinks(footer)}
${scripts.replace(/src="/g, `src="${rel}`)}
</body>
</html>`;
}

/* ---------- 4. generar ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const routes = ['home', ...Object.keys(PAGES)];
let n = 0;

for (const route of routes) {
  let bodyHtml, mdHtml, p;
  if (route === 'home') {
    p = {
      t: 'Inteligencia artificial a medida para empresas',
      d: 'Diseñamos, construimos y mantenemos IA a medida para empresas: asistentes y agentes, automatización de procesos, software a medida y formación. Datos en la UE.',
      h1: 'Calibra', crumb: [],
      /* las preguntas de la portada, en el formato del que sale el FAQPage */
      html: [...homeDoc.matchAll(/aria-expanded[^>]*>([^<]+)<[\s\S]*?<\/h3>\s*<p[^>]*>([^<]+)<\/p>/g)].map(m => `<details><summary>${m[1]}</summary><p>${m[2]}</p></details>`).join('')
    };
    bodyHtml = soloTexto(homeDoc.slice(homeDoc.indexOf('<body')));
  } else {
    p = PAGES[route];
    const notice = '';
    const body = (p.html || '').replace('{{FORM}}', '<div style="max-width:760px">' + FRAG.FORM + '</div>');
    const fecha = p.date ? '<p class="date">Publicado el ' + p.date + ' · revisado el ' + fechaEs(REVISADO) + ' · Equipo de Calibra</p>' : '';
    bodyHtml = fixLinks('<section class="page"><div class="wrap">' + notice + (p.landing
      ? '<div class="page-head"><h1>' + p.h1 + '</h1>' + (p.sub ? '<p class="sub">' + p.sub + '</p>' : '') + fecha + '</div><div class="body">' + body + '</div>'
      : sandbox.window.LAYOUT(p, { route, crumb: crumbHtml(p), date: fecha, body, base: '/' }) + relHtml(p.rel) + ctaHtml()) + '</div></section>');
    const lp = p.landing && sandbox.window.LANDING(p, route);
    if (lp) { mdHtml = bodyHtml; bodyHtml = fixLinks(lp); } // a los buscadores en Markdown va el texto sin adornos
  }
  const dir = route === 'home' ? OUT : path.join(OUT, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), route === 'home' ? homePage(p) : page(route, p, bodyHtml));
  fs.writeFileSync(path.join(dir, 'index.md'), `Fuente: ${url(route)}\n\n> ${p.d}\n\n${toMd(mdHtml || bodyHtml)}`);
  n++;
}

/* assets */
for (const f of ['pages-viz.js', 'pages-core.js', 'pages-blog.js', 'pages-legal.js', 'pages-id.js', 'pages-extra.js', 'pages-landing.js', 'consent.js', 'llms.txt']) {
  if (fs.existsSync(path.join(SRC, f))) fs.copyFileSync(path.join(SRC, f), path.join(OUT, f));
}
fs.cpSync(path.join(SRC, 'marca'), path.join(OUT, 'marca'), { recursive: true });
fs.cpSync(path.join(SRC, 'vendor'), path.join(OUT, 'vendor'), { recursive: true }); // three.js, para el robot de la portada
fs.cpSync(path.join(SRC, 'media'), path.join(OUT, 'media'), { recursive: true });
fs.cpSync(path.join(SRC, 'ejemplos'), path.join(OUT, 'ejemplos'), { recursive: true }); // webs de ejemplo, cada una con su HTML propio
fs.cpSync(path.join(SRC, 'fonts'), path.join(OUT, 'fonts'), { recursive: true }); // tipografías propias (Geist, Michroma, JetBrains Mono; licencia OFL)

/* el script del router vive inline en index.html: lo extraemos a app.js */
const iStart = index.lastIndexOf('<script>');
const inline = index.slice(iStart + 8, index.indexOf('</script>', iStart));
fs.writeFileSync(path.join(OUT, 'app.js'), inline.replace(/https:\/\/calibra\.example/g, DOMAIN));
const stamp = require('crypto').createHash('sha1')
  .update(inline + fs.readFileSync(path.join(SRC, 'consent.js'))).digest('hex').slice(0, 8);
for (const route of routes) {
  const file = route === 'home' ? path.join(OUT, 'index.html') : path.join(OUT, route, 'index.html');
  let html = fs.readFileSync(file, 'utf8');
  const depth = route === 'home' ? 0 : route.split('/').length;
  const rel = depth === 0 ? '' : '../'.repeat(depth);
  if (route !== 'home') html = html.replace(/<script>[\s\S]*?<\/script>/, `<script src="${rel}app.js?v=${stamp}"></script>`); // la portada no usa el router
  html = html.replace('consent.js"', `consent.js?v=${stamp}"`);
  fs.writeFileSync(file, html);
}

/* sitemap */
const prio = r => r === 'home' ? '1.0' : (!r.includes('/') ? '0.9' : r.startsWith('servicios/') ? '0.9' : '0.7');
fs.writeFileSync(path.join(OUT, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  routes.filter(r => !(PAGES[r] || {}).noindex).map(r => `  <url><loc>${url(r)}</loc><lastmod>${TODAY}</lastmod><priority>${prio(r)}</priority></url>`).join('\n') +
  '\n</urlset>\n');

/* robots */
fs.writeFileSync(path.join(OUT, 'robots.txt'),
  fs.readFileSync(path.join(SRC, 'robots.txt'), 'utf8').replace(/https:\/\/calibra\.example/g, DOMAIN));

/* RSS del blog: los agregadores y varios rastreadores de IA lo consumen */
const posts = Object.keys(PAGES).filter(r => r.startsWith('blog/'));
fs.writeFileSync(path.join(OUT, 'feed.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel>\n' +
  `<title>Calibra — blog</title>\n<link>${DOMAIN}/blog/</link>\n` +
  '<description>Automatización de procesos con IA para empresas.</description>\n<language>es-es</language>\n' +
  posts.map(r => `<item><title>${esc(PAGES[r].h1)}</title><link>${url(r)}</link><guid>${url(r)}</guid><description>${esc(PAGES[r].d)}</description></item>`).join('\n') +
  '\n</channel></rss>\n');


/* Las URLs antiguas de la web de producto (plataforma.txt) redirigen a su subdominio. Las páginas retiradas de esta web, a la que las sustituye. */
const VIEJAS = fs.readFileSync(path.join(SRC, 'plataforma.txt'), 'utf8').split('\n').filter(Boolean).map(r => [r, PLATAFORMA + r]);
for (const [r, to] of [...VIEJAS, ['servicios/formacion-ia', url('servicios')]]) {
  fs.mkdirSync(path.join(OUT, r), { recursive: true });
  fs.writeFileSync(path.join(OUT, r, 'index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>Calibra</title>
<link rel="canonical" href="${to}">
<meta name="robots" content="noindex,follow">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)} + location.search + location.hash);</script>
</head><body style="background:#05060B;color:#F1F3FA;font-family:system-ui,sans-serif;padding:40px">
<p>This page has moved to <a style="color:#A894FF" href="${to}">${to}</a>.</p>
</body></html>
`);
}

/* CNAME para dominio propio en GitHub Pages + .nojekyll */
try {
  const host = new URL(DOMAIN).hostname;
  if (!host.endsWith('github.io') && !host.endsWith('pages.dev') && !host.endsWith('netlify.app')) {
    fs.writeFileSync(path.join(OUT, 'CNAME'), host + '\n');
  }
} catch (e) { /* dominio no valido: sin CNAME */ }
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

console.log(`\n  ${n} páginas generadas en ./dist`);
console.log(`  dominio: ${DOMAIN}`);
console.log(`  + sitemap.xml, robots.txt, feed.xml, llms.txt y /marca\n`);
console.log('  Comprueba antes de subir:');
console.log('   · que el aviso legal y la privacidad ya no tienen campos entre corchetes');
console.log('   · que cada página abre sin JavaScript (desactívalo y recarga)');
console.log('   · que el servidor sirve /ruta/ sin barra final con redirección 301\n');
