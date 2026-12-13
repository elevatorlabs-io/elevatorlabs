// Postproceso del prerenderizado (se ejecuta tras `ng build`):
//  1. URLs limpias: `ruta/index.html` pasa a `ruta.html` (static-web-server lo sirve en `/ruta` con 200, sin redirección ni barra final).
//  2. `404/index.html` pasa a `404.html` (page404 de sws.toml).
//  3. Inserta el CSS en línea en cada HTML y borra la hoja suelta (sin petición que bloquee el primer pintado).
//  4. Genera sitemap.xml con URLs limpias desde PAGE_META, falla si hay títulos o descripciones repetidos y comprueba los enlaces de llms.txt.
//  5. Calcula el hash sha256 de cada script en línea y exige que figure en el script-src de sws.toml.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const OUT = 'dist/elevatorlabs-landing/browser';
const SITE = 'https://elevatorlabs.io';
const { PAGE_META } = await import('../src/app/seo/page-meta.ts');
const fail = (msg) => {
  console.error(`✘ ${msg}`);
  process.exit(1);
};

// 1 y 2. URLs limpias
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
if (existsSync(join(OUT, 'index.csr.html'))) rmSync(join(OUT, 'index.csr.html'));
for (const file of walk(OUT).filter((f) => f.endsWith('/index.html') && f !== join(OUT, 'index.html'))) {
  const dir = dirname(file);
  renameSync(file, `${dir}.html`);
  rmSync(dir, { recursive: true, force: true });
}
renameSync(join(OUT, '404.html'), join(OUT, '404.html')); // falla si no existe

// 3. CSS en línea
const htmls = walk(OUT).filter((f) => f.endsWith('.html'));
const cssFiles = new Set();
for (const f of htmls) {
  let html = readFileSync(f, 'utf8');
  html = html.replace(/<link rel="stylesheet" href="\/?(styles-[^"]+\.css)"[^>]*>/, (_, name) => {
    cssFiles.add(name);
    return `<style>${readFileSync(join(OUT, name), 'utf8')}</style>`;
  });
  writeFileSync(f, html);
}
for (const name of cssFiles) rmSync(join(OUT, name));

// 4. Sitemap y comprobaciones de SEO
const warn = [];
const titles = new Map();
const descs = new Map();
for (const [route, m] of Object.entries(PAGE_META)) {
  if (titles.has(m.title)) fail(`Título duplicado: «${m.title}» (${titles.get(m.title)} y ${route})`);
  if (descs.has(m.description)) fail(`Descripción duplicada en ${descs.get(m.description)} y ${route}`);
  titles.set(m.title, route);
  descs.set(m.description, route);
  if (m.title.length > 70) warn.push(`Título de ${route} con ${m.title.length} caracteres (>70)`);
  if (m.description.length > 165) warn.push(`Descripción de ${route} con ${m.description.length} caracteres (>165)`);
  const file = route === '/' ? join(OUT, 'index.html') : join(OUT, `${route.slice(1)}.html`);
  if (!existsSync(file)) fail(`Falta el HTML prerenderizado de ${route}`);
  const html = readFileSync(file, 'utf8');
  const canonical = route === '/' ? `${SITE}/` : `${SITE}${route}`;
  if (!html.includes(`<link rel="canonical" href="${canonical}">`)) fail(`Canonical incorrecta o ausente en ${route}`);
  if (!html.includes('<title>')) fail(`Sin <title> en ${route}`);
  // Sin <base href="/"> los scripts relativos (main-*.js) dan 404 en rutas anidadas como /servicios/*.
  if (!/<base href="\/"\s*\/?>/.test(html)) fail(`Falta <base href="/"> en ${route}`);
  if (html.includes('app-not-found')) fail(`${route} se prerenderizó como página 404 (revisa el orden de app.routes.ts)`);
  if (/terms-of-service|privacy-policy/.test(route)) {
    const words = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
    if (words < 2000) fail(`La página legal ${route} tiene solo ${words} palabras (<2000)`);
  }
}
warn.forEach((w) => console.warn(`▲ ${w}`));

const today = new Date().toISOString().slice(0, 10);
const urls = Object.entries(PAGE_META)
  .map(([route, m]) => `  <url>\n    <loc>${route === '/' ? `${SITE}/` : `${SITE}${route}`}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${m.priority}</priority>\n  </url>`)
  .join('\n');
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

// llms.txt: cada enlace al sitio debe ser una ruta que existe en PAGE_META (si se renombra una página, el build lo avisa).
const llms = join(OUT, 'llms.txt');
if (!existsSync(llms)) fail('Falta llms.txt en public/');
for (const [, path] of readFileSync(llms, 'utf8').matchAll(/https:\/\/elevatorlabs\.io(\/[^\s)]*)/g)) {
  const route = path.replace(/\/+$/, '') || '/';
  if (!(route in PAGE_META)) fail(`llms.txt enlaza ${route}, que no está en PAGE_META`);
}

// 5. Hashes de scripts en línea frente al CSP de sws.toml
const sws = readFileSync('sws.toml', 'utf8');
const hashes = new Set();
for (const f of htmls) {
  for (const m of readFileSync(f, 'utf8').matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/application\/(ld\+)?json/.test(m[1])) continue;
    hashes.add(`'sha256-${createHash('sha256').update(m[2]).digest('base64')}'`);
  }
}
const missing = [...hashes].filter((h) => !sws.includes(h));
if (missing.length) fail(`Scripts en línea sin hash en el script-src de sws.toml:\n  ${missing.join('\n  ')}`);

console.log(`✔ ${htmls.length} HTML, sitemap con ${Object.keys(PAGE_META).length} URLs, ${hashes.size} hashes CSP verificados`);
