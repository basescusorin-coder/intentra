const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const publicPages = [
  ["index.html", "https://intentra.ch/"],
  ["comunitate/index.html", "https://intentra.ch/comunitate/"],
  ["contact/index.html", "https://intentra.ch/contact/"],
  ["joburi/index.html", "https://intentra.ch/joburi/"],
  ["comunitate/public/privacy.html", "https://intentra.ch/comunitate/privacy.html"],
  ["comunitate/public/terms.html", "https://intentra.ch/comunitate/terms.html"],
  ["comunitate/public/rules.html", "https://intentra.ch/comunitate/rules.html"],
];
const faq = [
  ["Este gratuit? Trebuie să îmi fac cont?", "INTENTRA poate fi folosit gratuit și fără cont. Platformele externe au propriile condiții și eventuale costuri."],
  ["Îmi arată oferte disponibile în timp real?", "Nu încă. INTENTRA îți recomandă platforme, fără să preia automat anunțurile sau să confirme disponibilitatea lor."],
  ["Unde pot căuta?", "Selecția actuală se concentrează în principal pe Elveția. Platformele internaționale pentru hoteluri permit și alte destinații."],
];

test("sitemap lists every public canonical page and robots permits them", () => {
  const sitemap = read("sitemap.xml");
  for (const [, canonical] of publicPages) assert.ok(sitemap.includes(`<loc>${canonical}</loc>`), `${canonical} missing from sitemap`);
  assert.doesNotMatch(sitemap, /#|ghiduri-draft/);
  const robots = read("robots.txt");
  assert.match(robots, /User-agent:\s*\*\s+Allow:\s*\//);
  assert.match(robots, /Sitemap:\s*https:\/\/intentra\.ch\/sitemap\.xml/);
});

test("all public pages have a unique Romanian title, description and canonical", () => {
  const titles = [];
  const descriptions = [];
  for (const [file, canonical] of publicPages) {
    const html = read(file);
    const title = html.match(/<title>([^<]+)<\/title>/i)?.[1];
    const description = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i)?.[1];
    assert.ok(title, `${file}: missing title`);
    assert.ok(description, `${file}: missing meta description`);
    assert.equal((html.match(/<link\s+rel="canonical"/gi) || []).length, 1, `${file}: expected one canonical`);
    assert.match(html, new RegExp(`<link\\s+rel="canonical"\\s+href="${canonical.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`), `${file}: canonical mismatch`);
    titles.push(title);
    descriptions.push(description);
  }
  assert.equal(new Set(titles).size, titles.length, "titles should be unique");
  assert.equal(new Set(descriptions).size, descriptions.length, "descriptions should be unique");
});

test("homepage has WebSite, Organization and exact FAQPage structured data without personal contact data", () => {
  const html = read("index.html");
  const objects = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const website = objects.find((x) => x["@type"] === "WebSite");
  const organization = objects.find((x) => x["@type"] === "Organization");
  const faqPage = objects.find((x) => x["@type"] === "FAQPage");
  assert.ok(website);
  assert.ok(organization);
  assert.ok(faqPage);
  assert.equal(organization.url, "https://intentra.ch/");
  assert.equal(organization.logo, "https://intentra.ch/intentra-logo.png");
  assert.equal("address" in organization, false);
  assert.equal("telephone" in organization, false);
  assert.deepEqual(faqPage.mainEntity.map((x) => [x.name, x.acceptedAnswer.text]), faq);
});

test("homepage and community provide large-image OG and Twitter metadata with a 1200x630 image", () => {
  const home = read("index.html");
  const community = read("comunitate/index.html");
  for (const [file, html] of [["homepage", home], ["community", community]]) {
    assert.match(html, /property="og:image" content="https:\/\/intentra\.ch\/og-intentra\.png"/, `${file}: OG image missing`);
    assert.match(html, /name="twitter:card" content="summary_large_image"/, `${file}: Twitter card missing`);
    assert.match(html, /name="twitter:image" content="https:\/\/intentra\.ch\/og-intentra\.png"/, `${file}: Twitter image missing`);
  }
  const image = fs.readFileSync(path.join(root, "og-intentra.png"));
  assert.equal(image.toString("hex", 0, 8), "89504e470d0a1a0a");
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
});

test("homepage links to Community and Jobs with descriptive labels", () => {
  const html = read("index.html");
  assert.match(html, /<a href="\/comunitate\/" data-ui="communityLink">Comunitatea românilor din Elveția<\/a>/);
  assert.match(html, /<a href="\/joburi\/" data-ui="joburiLink">Caută locuri de muncă în Elveția<\/a>/);
  assert.doesNotMatch(html, /<a[^>]+href="\/(?:comunitate|joburi)\/"[^>]*>\s*(?:click aici|aici)\s*</i);
});

test("public page images have alt attributes and the root favicon exists", () => {
  for (const file of ["index.html", "comunitate/index.html", "contact/index.html", "joburi/index.html"]) {
    const html = read(file);
    for (const image of html.matchAll(/<img\b[^>]*>/gi)) assert.match(image[0], /\balt=/i, `${file}: image missing alt attribute`);
  }
  assert.match(read("index.html"), /href="\/favicon\.png"/);
  assert.ok(fs.existsSync(path.join(root, "favicon.png")));
});

test("five unpublished Romanian guide drafts contain 400–600 body words and official source links", () => {
  const dir = path.join(root, "ghiduri-draft", "ro");
  const files = fs.readdirSync(dir).filter((name) => name.endsWith(".md"));
  assert.equal(files.length, 5);
  for (const file of files) {
    const text = fs.readFileSync(path.join(dir, file), "utf8");
    assert.match(text, /^status: DRAFT — nu este publicat$/m);
    assert.match(text, /^owner_confirmation:/m);
    assert.match(text, /^  - https:\/\/[^\s]+/m);
    const body = text.replace(/^---\n[\s\S]*?\n---\n/, "");
    const words = body.trim().split(/\s+/).length;
    assert.ok(words >= 400 && words <= 600, `${file}: ${words} words`);
  }
});
