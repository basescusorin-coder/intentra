import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
const root = resolve('..');
const community = readFileSync(resolve(root, 'comunitate/index.html'), 'utf8');
const impressum = readFileSync(resolve(root, 'comunitate/public/impressum.html'), 'utf8');
const legalPages = [
  ['comunitate/public/privacy.html','privacy'],
  ['comunitate/public/rules.html','rules'],
  ['comunitate/public/terms.html','terms'],
  ['contact/index.html','contact'],
  ['comunitate/public/impressum.html','impressum'],
];
for (const [file, title] of legalPages) {
  const html = readFileSync(resolve(root, file), 'utf8');
  test(title + ' page has all three languages and approved contact email', () => {
    assert.match(html, /mailto:contact@intentra\.ch/);
    for (const lang of ['ro','de','en']) assert.match(html, new RegExp('lang="' + lang + '"'));
    assert.match(html, /id="language"/);
    assert.doesNotMatch(html, /Lerchenweg|077 998 05 69/);
  });
}
test('Community points to local privacy and rules pages and contact email', () => {
  assert.match(community, /href="\.\/privacy\.html"/);
  assert.match(community, /href="\.\/rules\.html"/);
  assert.match(community, /mailto:contact@intentra\.ch/);
  assert.match(community, /href="\.\/impressum\.html">Impressum<\/a>/);
});
test('operator identity appears only on the three-language Impressum page', () => {
  assert.equal((impressum.match(/Sorin Băsescu/g) || []).length, 3);
  for (const [file] of legalPages.filter(([file]) => !file.endsWith('impressum.html'))) {
    const html = readFileSync(resolve(root, file), 'utf8');
    assert.doesNotMatch(html, /Sorin\s+(?:Băsescu|Basescu)/i, `${file} must point to Impressum without repeating the operator identity`);
    assert.match(html, /href="(?:\.\/impressum\.html|\.\.\/comunitate\/impressum\.html)">Impressum<\/a>/, `${file} links to Impressum`);
  }
  assert.match(readFileSync(resolve(root, 'sitemap.xml'), 'utf8'), /https:\/\/intentra\.ch\/comunitate\/impressum\.html/);
  const assembler = readFileSync(resolve(root, 'comunitate/scripts/assemble-site.mjs'), 'utf8');
  assert.match(assembler, /'privacy\.html', 'rules\.html', 'terms\.html', 'impressum\.html'/);
  assert.match(assembler, /Operator identity must appear only on Impressum/);
});
test('Jobs remains an external-source search category, with internal applications closed', () => {
  const app = readFileSync(resolve(root, 'comunitate/src/main.js'), 'utf8');
  const jobs = readFileSync(resolve(root, 'joburi/index.html'), 'utf8');
  assert.match(community, /directorul de surse INTENTRA/);
  assert.doesNotMatch(community, /până la clarificarea AVG\/AVV/);
  assert.match(app, /directorul de surse INTENTRA/);
  assert.match(app, /original portal/);
  assert.match(jobs, /source|surs/i);
  assert.doesNotMatch(app, /Jobs category is disabled|Job-Kategorie ist deaktiviert/);
});
test('Terms are linked from public legal and main-site navigation', () => {
  const rules = readFileSync(resolve(root, 'comunitate/public/rules.html'), 'utf8');
  const privacy = readFileSync(resolve(root, 'comunitate/public/privacy.html'), 'utf8');
  const contact = readFileSync(resolve(root, 'contact/index.html'), 'utf8');
  const home = readFileSync(resolve(root, 'index.html'), 'utf8');
  assert.match(rules, /href="\.\/terms\.html"/);
  assert.match(privacy, /href="\.\/terms\.html"/);
  assert.match(contact, /terms\.html/);
  assert.match(home, /\/comunitate\/terms\.html/);
});
