import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { guides, localizedSections, locales } from './localized-pages.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const links = (path, title, description, group, body, lang, extra = {}) => ({ path, title, description, group, body, lang, ...extra });
const pages = [];
const sitemapMap = new Map([
  ['/',[['ro','/'],['de','/de/'],['en','/en/']]],
]);

function localeLinks(group, currentPath) {
  const options = group.map(([lang, path]) => `<link rel="alternate" hreflang="${locales[lang].alternate}" href="https://intentra.ch${path}">`).join('\n  ');
  const roPath = group.find(([lang]) => lang === 'ro')?.[1] ?? currentPath;
  return `${options}\n  <link rel="alternate" hreflang="x-default" href="https://intentra.ch${roPath}">`;
}

function wrap(page, alternateGroup, content) {
  const canonical = `https://intentra.ch${page.path}`;
  sitemapMap.set(page.path, alternateGroup);
  const alternates = localeLinks(alternateGroup, page.path);
  const langNav = `<div class="lang-nav" aria-label="Language">${alternateGroup.map(([code,href]) => `<a href="${href}" lang="${locales[code].html}"${page.lang===locales[code].html?' aria-current="page"':''}>${code.toUpperCase()}</a>`).join('')}</div>`;
  const html = `<!doctype html>
<html lang="${page.lang}"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="index,follow"><meta name="description" content="${escape(page.description)}">
  <link rel="canonical" href="${canonical}">
  ${alternates}
  <link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/assets/seo-content.css">
  <meta property="og:type" content="website"><meta property="og:site_name" content="INTENTRA.CH"><meta property="og:title" content="${escape(page.title)}"><meta property="og:description" content="${escape(page.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="https://intentra.ch/og-intentra.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(page.title)}"><meta name="twitter:description" content="${escape(page.description)}"><meta name="twitter:image" content="https://intentra.ch/og-intentra.png">
  <title>${escape(page.title)}</title>
  ${page.jsonLd ? `<script type="application/ld+json">${JSON.stringify(page.jsonLd)}</script>` : ''}
</head><body><a class="skip" href="#main">${page.lang.startsWith('de') ? 'Zum Inhalt' : page.lang.startsWith('en') ? 'Skip to content' : 'Sari la conținut'}</a>
<header class="site-head"><a class="brand" href="${page.lang.startsWith('de') ? '/de/' : page.lang.startsWith('en') ? '/en/' : '/'}"><img src="/intentra-logo.png" alt="INTENTRA.CH"><span>INTENTRA<span class="dot">.CH</span></span></a><nav aria-label="${page.lang.startsWith('de') ? 'Hauptnavigation' : page.lang.startsWith('en') ? 'Main navigation' : 'Navigare'}"><a href="${page.lang.startsWith('de') ? '/de/' : page.lang.startsWith('en') ? '/en/' : '/'}">${page.lang.startsWith('de') ? 'Suche' : page.lang.startsWith('en') ? 'Search' : 'Căutare'}</a><a href="${page.lang.startsWith('de') ? '/de/community/' : page.lang.startsWith('en') ? '/en/community/' : '/comunitate/'}">${page.lang.startsWith('de') ? 'Community' : page.lang.startsWith('en') ? 'Community' : 'Comunitate'}</a><a href="${page.lang.startsWith('de') ? '/de/jobs/' : page.lang.startsWith('en') ? '/en/jobs/' : '/joburi/'}">${page.lang.startsWith('de') ? 'Jobs' : page.lang.startsWith('en') ? 'Jobs' : 'Joburi'}</a><a href="${page.lang.startsWith('de') ? '/de/ratgeber/' : page.lang.startsWith('en') ? '/en/guides/' : '/ghiduri/'}">${page.lang.startsWith('de') ? 'Ratgeber' : page.lang.startsWith('en') ? 'Guides' : 'Ghiduri'}</a></nav>${langNav}</header>
<main id="main" class="container">${content}</main>
<footer class="site-foot"><a href="/contact/">${page.lang.startsWith('de') ? 'Kontakt' : page.lang.startsWith('en') ? 'Contact' : 'Contact'}</a><a href="/comunitate/privacy.html">${page.lang.startsWith('de') ? 'Datenschutz' : page.lang.startsWith('en') ? 'Privacy' : 'Confidențialitate'}</a><a href="/comunitate/terms.html">${page.lang.startsWith('de') ? 'Bedingungen' : page.lang.startsWith('en') ? 'Terms' : 'Termeni'}</a><a href="/contact/#impressum">Impressum</a></footer></body></html>`;
  return html;
}

function sectionPage(page, data) {
  const cards = data.cards ? `<section class="card-grid" aria-label="${data.h1}">${data.cards.map(([title, text]) => `<article class="card"><h2>${escape(title)}</h2><p>${escape(text)}</p></article>`).join('')}</section>` : '';
  const cta = `<p class="callout"><a class="button" href="${page.lang.startsWith('de') ? data.cta.includes('Suche öffnen') ? '/' : data.cta.includes('Jobs') ? '/joburi/' : '/comunitate/' : page.lang.startsWith('en') ? data.cta.includes('search') ? '/' : data.cta.includes('Jobs') ? '/joburi/' : '/comunitate/' : '/'}">${escape(data.cta)}</a></p>`;
  const note = data.note ? `<p class="note">${escape(data.note)}</p>` : '';
  const content = `<article><p class="kicker">INTENTRA.CH · ${escape(data.h1)}</p><h1>${escape(data.h1)}</h1><p class="lead">${escape(data.intro)}</p>${cards}${cta}${note}<p class="disclaimer">${escape(localizedSections[page.lang.slice(0,2)]?.disclaimer ?? 'INTENTRA links to external sources. Check details directly with each provider.')}</p></article>`;
  return wrap(page, page.group, content);
}

function markdownToHtml(markdown) {
  const body = markdown.replace(/^---[\s\S]*?---\s*/u, '').trim().split(/\n\s*\n/u);
  return body.map((block) => {
    const text = block.trim();
    const heading = text.match(/^(#{1,3})\s+(.+)$/u);
    if (heading) {
      if (heading[1].length === 1) return '';
      return `<h${heading[1].length}>${inline(heading[2])}</h${heading[1].length}>`;
    }
    if (text.startsWith('**Surse oficiale:**')) return `<p class="sources"><strong>Surse oficiale:</strong> ${inline(text.replace(/^\*\*Surse oficiale:\*\*\s*/u,''))}</p>`;
    return `<p>${inline(text.replace(/\n/g,' '))}</p>`;
  }).filter(Boolean).join('\n');
}

function inline(text) {
  return escape(text).replace(/\[([^\]]+)\]\((https?:[^)]+)\)/gu, '<a href="$2" rel="noopener noreferrer">$1</a>').replace(/\*\*([^*]+)\*\*/gu, '<strong>$1</strong>');
}

for (const lang of ['de', 'en']) {
  const section = localizedSections[lang];
  const defs = [
    ['home', section.home], ['community', section.community], ['jobs', section.jobs],
  ];
  for (const [kind, data] of defs) {
    const route = data.path;
    const path = route.endsWith('/') ? route : `${route}/`;
    const group = kind === 'home' ? [['ro','/'], ['de','/de/'], ['en','/en/']] : kind === 'community' ? [['ro','/comunitate/'],['de','/de/community/'],['en','/en/community/']] : kind === 'jobs' ? [['ro','/joburi/'],['de','/de/jobs/'],['en','/en/jobs/']] : [['ro','/ghiduri/'],['de','/de/ratgeber/'],['en','/en/guides/']];
    const page = links(path,data.title,data.description,group,data.intro,lang);
    const groups = kind === 'home' ? data.cards : null;
    const html = sectionPage(page,{...data,cards:groups});
    const file = resolve(root,path.slice(1),'index.html'); await mkdir(dirname(file),{recursive:true}); await writeFile(file,html);
  }
}

for (const guide of guides) {
  const paths = { ro:`/ghiduri/${guide.ro.path}/`, de:`/de/ratgeber/${guide.de.path}/`, en:`/en/guides/${guide.en.path}/` };
  const group = Object.entries(paths);
  for (const lang of ['ro','de','en']) {
    const def = guide[lang];
    let body;
    if (lang === 'ro') body = markdownToHtml(await readFile(resolve(root,def.draft),'utf8'));
    else {
      const sections = guide.body[lang].map(([heading,text]) => `<h2>${escape(heading)}</h2><p>${escape(text)}</p>`).join('\n');
      body = `<p class="lead">${escape(def.description)}</p>${sections}`;
    }
    const sources = `<section class="source-box"><h2>${lang==='ro'?'Surse oficiale':lang==='de'?'Offizielle Quellen':'Official sources'}</h2><ul>${guide.sources.map(([name,url])=>`<li><a href="${url}" rel="noopener noreferrer">${escape(name)}</a></li>`).join('')}</ul></section>`;
    const disclaimer = lang==='ro' ? 'Acest ghid oferă orientare generală, nu consultanță individuală juridică, financiară sau medicală. Verifică cerințele actuale la autoritatea competentă.' : localizedSections[lang].disclaimer;
    const page = links(paths[lang],def.title,def.description,group,body,lang,{jsonLd:{'@context':'https://schema.org','@type':'Article','headline':def.title,'description':def.description,'inLanguage':locales[lang].html,'mainEntityOfPage':`https://intentra.ch${paths[lang]}`,'author':{'@type':'Organization','name':'INTENTRA.CH'},'publisher':{'@type':'Organization','name':'INTENTRA.CH','url':'https://intentra.ch/'}}});
    const content = `<article class="guide"><p class="kicker"><a href="${locales[lang].guides}">${escape(locales[lang].guideLabel)}</a> / INTENTRA.CH</p><h1>${escape(def.title)}</h1>${body}${sources}<p class="disclaimer">${escape(disclaimer)}</p><p class="callout"><a class="button" href="/">${lang==='ro'?'Caută pe INTENTRA':lang==='de'?'Mit INTENTRA suchen':'Search with INTENTRA'}</a> <a href="${locales[lang].community}">${lang==='ro'?'Comunitate':lang==='de'?'Community':'Community'}</a></p></article>`;
    const file = resolve(root,paths[lang].slice(1),'index.html'); await mkdir(dirname(file),{recursive:true}); await writeFile(file,wrap(page,group,content));
  }
}

const roHubPath='/ghiduri/';
const hubTitles={ro:['Ghiduri practice pentru românii din Elveția','Ghiduri utile despre locuințe, asigurări, joburi și formalități pentru românii din Elveția. Verifică fiecare regulă la sursa oficială.','Ghiduri pentru românii din Elveția'],de:[localizedSections.de.guideHub.title,localizedSections.de.guideHub.description,localizedSections.de.guideHub.h1],en:[localizedSections.en.guideHub.title,localizedSections.en.guideHub.description,localizedSections.en.guideHub.h1]};
for (const lang of ['ro','de','en']) {
  const paths={ro:roHubPath,de:'/de/ratgeber/',en:'/en/guides/'}; const path=paths[lang];
  const [title,description,h1]=hubTitles[lang];
  const group=Object.entries(paths);
  const list=guides.map(g=>{const d=g[lang];const href=lang==='ro'?`/ghiduri/${d.path}/`:lang==='de'?`/de/ratgeber/${d.path}/`:`/en/guides/${d.path}/`;return `<li><a href="${href}">${escape(d.title)}</a><p>${escape(d.description)}</p></li>`}).join('');
  const intro=lang==='ro'?'Ghiduri originale cu surse oficiale și pași practici. Informațiile despre legi, termene, prețuri și cerințe pot varia; verifică-le înainte să iei o decizie.':localizedSections[lang].guideHub.intro;
  const page=links(path,title,description,group,intro,lang);
  const html=wrap(page,group,`<article><p class="kicker">INTENTRA.CH · ${escape(locales[lang].guideLabel)}</p><h1>${escape(h1)}</h1><p class="lead">${escape(intro)}</p><ul class="guide-list">${list}</ul><p class="callout"><a class="button" href="/">${lang==='ro'?'Caută pe INTENTRA':lang==='de'?'Mit INTENTRA suchen':'Search with INTENTRA'}</a></p></article>`);
  const file=resolve(root,path.slice(1),'index.html');await mkdir(dirname(file),{recursive:true});await writeFile(file,html);
}

sitemapMap.set('/comunitate/',[['ro','/comunitate/'],['de','/de/community/'],['en','/en/community/']]);
sitemapMap.set('/joburi/',[['ro','/joburi/'],['de','/de/jobs/'],['en','/en/jobs/']]);
for (const path of ['/contact/','/comunitate/privacy.html','/comunitate/terms.html','/comunitate/rules.html']) sitemapMap.set(path,[]);
const sitemapRows=[...sitemapMap.entries()].map(([path,group])=>{
  const canonical=`https://intentra.ch${path}`;
  const alternates=group.map(([lang,href])=>`    <xhtml:link rel="alternate" hreflang="${locales[lang].alternate}" href="https://intentra.ch${href}" />`).join('\n');
  const xdefault=group.length?`\n    <xhtml:link rel="alternate" hreflang="x-default" href="https://intentra.ch${group.find(([lang])=>lang==='ro')?.[1]??path}" />`:'';
  return `  <url><loc>${canonical}</loc>${alternates?`\n${alternates}`:''}${xdefault}\n  </url>`;
}).join('\n');
await writeFile(resolve(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapRows}\n</urlset>\n`);

console.log('Generated 24 localized SEO routes in de/, en/ and ghiduri/.');
