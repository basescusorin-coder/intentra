const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const test = require("node:test");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script, "index.html should contain its application script");

function extractFunction(name) {
  const start = script.indexOf(`function ${name}(`);
  assert.notEqual(start, -1, `index.html should define ${name}`);
  const end = script.indexOf("\nfunction ", start + 1);
  assert.notEqual(end, -1, `${name} should have a following function boundary`);
  return script.slice(start, end);
}

const sandbox = {};
vm.createContext(sandbox);
vm.runInContext([
  extractFunction("extractRequirements"),
  extractFunction("inferCategory"),
  extractFunction("searchUrl"),
  "globalThis.intentra = { extractRequirements, inferCategory, searchUrl };"
].join("\n"), sandbox);
const api = sandbox.intentra;

test("classifies Romanian, German and English searches into six categories", () => {
  assert.equal(api.inferCategory("Mercedes în Elveția"), "auto");
  assert.equal(api.inferCategory("Apartament de închiriat în Zürich"), "housing");
  assert.equal(api.inferCategory("Hotel în Zürich"), "hotels");
  assert.equal(api.inferCategory("Joburi în Wohlen"), "jobs");
  assert.equal(api.inferCategory("Laptop günstig kaufen"), "products");
  assert.equal(api.inferCategory("asigurare medicală obligatorie în Elveția"), "insurance");
  assert.equal(api.inferCategory("Krankenkasse vergleichen"), "insurance");
  assert.equal(api.inferCategory("compare travel insurance"), "insurance");
});


test("renders the five translated insurance subcategories and official Priminfo source", () => {
  assert.ok(html.includes("Priminfo.ch"));
  assert.ok(html.includes("https://www.priminfo.admin.ch/de/praemien/"));
  assert.ok(html.includes('categories:["Auto","Locuințe","Hoteluri","Joburi","Produse","Asigurări"]'));
  for (const phrase of ["Asigurare medicală obligatorie (LAMal)", "Asigurare auto", "Asigurare pentru locuință și bunuri", "Răspundere civilă privată", "Asigurare de călătorie"]) {
    assert.ok(html.includes(phrase), `missing insurance subcategory: ${phrase}`);
  }
  assert.match(html, /nu este broker/i);
  assert.match(html, /kein Versicherungsmakler/i);
  assert.match(html, /not an insurance broker/i);
});

test("extracts budget, year and place details from search text", () => {
  const requirements = api.extractRequirements("Caut Mercedes sub 10000 CHF din 2020 în Zürich");
  assert.ok(requirements.some(([kind, value]) => kind === "budget" && value.includes("10000")));
  assert.ok(requirements.some(([kind, value]) => kind === "year" && value === "2020"));
  assert.ok(requirements.some(([kind, value]) => kind === "place" && value === "Zürich"));
});

test("uses direct original platform search links with the user's query", () => {
  const car = new URL(api.searchUrl("AutoScout24", "https://fallback.example/", "Mercedes Zürich"));
  assert.equal(car.origin, "https://www.autoscout24.ch");
  assert.equal(car.pathname, "/de/s");
  assert.equal(car.searchParams.get("query"), "Mercedes Zürich");

  const job = new URL(api.searchUrl("jobs.ch", "https://fallback.example/", "Pflegefachfrau Muri"));
  assert.equal(job.origin, "https://www.jobs.ch");
  assert.equal(job.searchParams.get("term"), "Pflegefachfrau Muri");

  for (const [name, domain] of [["Homegate", "www.homegate.ch"], ["ImmoScout24", "www.immoscout24.ch"], ["Flatfox", "flatfox.ch"], ["tutti.ch", "www.tutti.ch"], ["anibis.ch", "www.anibis.ch"]]) {
    const url = new URL(api.searchUrl(name, "https://fallback.example/", "Wohnung Zürich"));
    assert.equal(url.origin, "https://www.google.com", `${name} fallback should open a query-focused search`);
    assert.equal(url.searchParams.get("q"), `site:${domain} Wohnung Zürich`, `${name} query should be scoped to its portal`);
  }

  assert.equal(api.searchUrl("Unknown", "https://fallback.example/", "test"), "https://fallback.example/");
});

test("keeps exactly one accessible three-language selector in the primary interface", () => {
  assert.equal((html.match(/class="languages"/g) || []).length, 1);
  assert.equal((html.match(/data-lang="(?:ro|de|en)"/g) || []).length, 3);
  assert.match(html, /languageLabel:"Alege limba"/);
  assert.match(html, /languageLabel:"Sprache wählen"/);
  assert.match(html, /languageLabel:"Choose language"/);
});


test("publishes contact and three-language legal routes without personal address data", () => {
  const contact = fs.readFileSync(path.join(__dirname, "..", "contact", "index.html"), "utf8");
  const privacy = fs.readFileSync(path.join(__dirname, "..", "comunitate", "public", "privacy.html"), "utf8");
  const rules = fs.readFileSync(path.join(__dirname, "..", "comunitate", "public", "rules.html"), "utf8");
  for (const source of [contact, privacy, rules]) assert.match(source, /mailto:contact@intentra\.ch/);
  for (const page of [contact, privacy, rules]) {
    for (const locale of ["ro", "de", "en"]) assert.match(page, new RegExp('lang="' + locale + '"'));
    assert.doesNotMatch(page, /Lerchenweg|077 998 05 69/);
  }
  for (const link of ["/contact/", "/joburi/", "/comunitate/privacy.html", "/comunitate/rules.html"]) assert.ok(html.includes(link));
});
