const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const publicSource = new Map([
  ['/', 'index.html'], ['/comunitate/', 'comunitate/index.html'], ['/joburi/', 'joburi/index.html'],
  ['/contact/', 'contact/index.html'], ['/comunitate/privacy.html', 'comunitate/public/privacy.html'],
  ['/comunitate/terms.html', 'comunitate/public/terms.html'], ['/comunitate/rules.html', 'comunitate/public/rules.html'],
]);
const sourceFor = (url) => {
  const pathname = new URL(url).pathname;
  if (publicSource.has(pathname)) return publicSource.get(pathname);
  return path.join(pathname.replace(/^\/+|\/+$/g, ''), 'index.html');
};

test('the sitemap exposes 31 real, self-canonical pages with unique titles and descriptions', () => {
  const xml = read('sitemap.xml');
  const urls = [...xml.matchAll(/<loc>(https:\/\/intentra\.ch[^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(urls.length, 31);
  assert.equal(new Set(urls).size, 31);
  assert.match(xml, /xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml"/);
  const titles = []; const descriptions = [];
  for (const url of urls) {
    const file = sourceFor(url);
    assert.ok(fs.existsSync(path.join(root, file)), `${url} missing physical page ${file}`);
    const html = read(file);
    const title = html.match(/<title>([^<]+)<\/title>/i)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/i)?.[1];
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];
    assert.ok(title, `${url}: title missing`); assert.ok(description, `${url}: description missing`);
    assert.equal(canonical, url, `${url}: canonical mismatch`);
    assert.match(html, /<html lang="[^\"]+"/i, `${url}: html lang missing`);
    const pathname = new URL(url).pathname;
    const expectedH1 = ['/contact/','/comunitate/privacy.html','/comunitate/terms.html','/comunitate/rules.html'].includes(pathname) ? 3 : 1;
    assert.equal((html.match(/<h1\b/gi) || []).length, expectedH1, `${url}: unexpected H1 count`);
    titles.push(title); descriptions.push(description);
  }
  assert.equal(new Set(titles).size, urls.length, 'titles must be unique');
  assert.equal(new Set(descriptions).size, urls.length, 'descriptions must be unique');
});

test('hreflang page groups are reciprocal and point to pages in the sitemap', () => {
  const sitemap = read('sitemap.xml');
  const urls = new Set([...sitemap.matchAll(/<loc>(https:\/\/intentra\.ch[^<]+)<\/loc>/g)].map((m) => m[1]));
  for (const url of urls) {
    const html = read(sourceFor(url));
    const alternates = [...html.matchAll(/hreflang="(ro-CH|de-CH|en-CH)" href="([^"]+)"/g)];
    for (const [, , target] of alternates) {
      assert.ok(urls.has(target), `${url}: hreflang target not listed ${target}`);
      assert.match(read(sourceFor(target)), new RegExp(`hreflang="(?:ro-CH|de-CH|en-CH)" href="${url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`), `${url}: alternate is not reciprocal for ${target}`);
    }
  }
  for (const url of ['/de/','/en/','/de/community/','/en/community/','/de/jobs/','/en/jobs/']) {
    assert.ok(urls.has(`https://intentra.ch${url}`), `${url} missing from sitemap`);
  }
});

test('localized entry pages describe the active Romanian Community and Jobs routes honestly', () => {
  for (const file of ['de/community/index.html','en/community/index.html']) {
    const html = read(file);
    assert.match(html, /href="\/comunitate\/"/);
    assert.match(html, /mainly in Romanian|hauptsächlich auf Rumänisch/i);
    assert.doesNotMatch(html, /coming soon|in Vorbereitung|en préparation/i);
  }
  for (const file of ['de/jobs/index.html','en/jobs/index.html']) {
    const html = read(file);
    assert.match(html, /href="\/joburi\/"/);
    assert.match(html, /does not recruit|rekrutiert nicht/i);
  }
});

test('current Community terms and flow support free publication; no ad-free claim is inferred from missing checkout code alone', () => {
  const terms = read('comunitate/public/terms.html');
  assert.match(terms, /Folosirea INTENTRA este gratuită în versiunea actuală/);
  const form = read('comunitate/index.html');
  assert.match(form, /id="postForm"/);
  assert.doesNotMatch(form, /checkout|payment-intent|billing|stripe/i);
});

test('homepage source count equals its configured destinations and covers all six categories', () => {
  const html = read('index.html');
  const destinations = html.match(/const sources=\{([\s\S]*?)\n\};/);
  const insurance = html.match(/const insuranceSources=\[([\s\S]*?)\n\];/);
  assert.ok(destinations); assert.ok(insurance);
  const sourceCount = (destinations[1].match(/https:\/\//g) || []).length;
  const insuranceCount = (insurance[1].match(/url:"https:\/\//g) || []).length;
  assert.equal(sourceCount, 15);
  assert.equal(insuranceCount, 5);
  assert.equal(sourceCount + insuranceCount, 20);
  for (const lang of ['ro','de','en']) {
    const block = html.match(new RegExp(`"${lang}":\\{([^}]+)\\}`))?.[1] ?? '';
    assert.match(block, /"metaTitle":"20 /);
  }
  assert.match(html, /const keys=\["auto","housing","hotels","jobs","products","insurance"\]/);
});

test('Swiss German generated pages use ss and guide source links stay explicit', () => {
  const files = [];
  const visit = (dir) => { for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) { const file=path.join(dir,entry.name); if(entry.isDirectory()) visit(file); else if(file.endsWith('.html')) files.push(file); } };
  visit('de');
  for (const file of files) assert.doesNotMatch(read(file), /ß/, `${file}: Swiss spelling must use ss`);
  for (const lang of ['ro','de','en']) {
    const hub = read(lang==='ro'?'ghiduri/index.html':lang==='de'?'de/ratgeber/index.html':'en/guides/index.html');
    for (const guide of ['apartment','insurance','jobs','contract','move']) {
      const source = read('seo/localized-pages.mjs');
      assert.ok(source.includes(`id: '${guide}'`));
    }
    assert.match(hub, /href="\/(?:ghiduri|de\/ratgeber|en\/guides)\//);
  }
});
