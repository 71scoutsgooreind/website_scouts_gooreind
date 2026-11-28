// scripts/prerender-seo.mjs
// Draait na `vite build`. Maakt voor elke pagina uit src/seo.js een eigen
// HTML-bestand met de juiste titel, beschrijving, canonieke link en de
// opgebouwde inhoud, plus sitemap.xml. Zo zien Google, Bing, WhatsApp en
// Facebook per pagina de juiste gegevens.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { paginas, canoniekeUrl, SITE_URL } from "../src/seo.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");

const sjabloon = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const { render } = await import(pathToFileURL(ssrEntry).href);

const escape = (t) =>
  t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function vervang(html, patroon, nieuw) {
  if (!patroon.test(html)) throw new Error(`Patroon niet gevonden: ${patroon}`);
  return html.replace(patroon, nieuw);
}

for (const pagina of paginas) {
  const url = canoniekeUrl(pagina.pad);
  const titel = escape(pagina.titel);
  const beschrijving = escape(pagina.beschrijving);
  let html = sjabloon;
  html = vervang(html, /<title>[\s\S]*?<\/title>/, `<title>${titel}</title>`);
  html = vervang(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${beschrijving}$2`);
  html = vervang(html, /(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${titel}$2`);
  html = vervang(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${beschrijving}$2`);
  html = vervang(html, /(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`);
  html = vervang(html, /(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`);
  html = vervang(html, /<div id="root"><\/div>/, `<div id="root">${render(pagina.pad)}</div>`);

  const map = pagina.pad === "/" ? dist : path.join(dist, ...pagina.pad.split("/").filter(Boolean));
  fs.mkdirSync(map, { recursive: true });
  fs.writeFileSync(path.join(map, "index.html"), html);
  console.log(`✓ ${pagina.pad}`);
}

const vandaag = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paginas
  .map(
    (p) => `  <url>
    <loc>${canoniekeUrl(p.pad)}</loc>
    <lastmod>${vandaag}</lastmod>
    <priority>${p.prioriteit}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`✓ sitemap.xml (${paginas.length} pagina's) voor ${SITE_URL}`);
