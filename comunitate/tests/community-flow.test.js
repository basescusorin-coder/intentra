import test from 'node:test';
import assert from 'node:assert/strict';
import { canShowAdminCard, createAuthRefreshScheduler, createLatestRequestGate, uniqueRowsById } from '../src/feed-state.js';
import { canShowPostImages, createPostPayloadFromForm, formatChfPrice, uploadPhotosIfEnabled } from '../src/post-model.js';
import { PHOTO_UPLOAD_ENABLED } from '../src/feature-flags.js';

const saleForm = price => ({
  category: 'sale',
  title: 'Kleiner Tisch',
  body: 'Ein gut erhaltener Tisch.',
  canton: 'AG',
  city: 'Bremgarten',
  price: String(price),
});

test('reconnect schedules one auth refresh and ignores initial/token refresh events', () => {
  const callbacks = [];
  let refreshes = 0;
  const schedule = createAuthRefreshScheduler(() => refreshes++, callback => callbacks.push(callback));

  assert.equal(schedule('INITIAL_SESSION'), false);
  assert.equal(schedule('TOKEN_REFRESHED'), false);
  assert.equal(schedule('SIGNED_IN'), true);
  assert.equal(schedule('SIGNED_IN'), false);
  callbacks.shift()();
  assert.equal(refreshes, 1);

  assert.equal(schedule('SIGNED_IN'), true); // a later reconnect is a new session change
  callbacks.shift()();
  assert.equal(refreshes, 2);
});

test('concurrent feed refreshes commit only the newest deduplicated post ids', async () => {
  const gate = createLatestRequestGate();
  const commits = [];
  let releaseOld;
  const oldRows = new Promise(resolve => { releaseOld = resolve; });
  const refresh = async rowsPromise => {
    const requestId = gate.start();
    const rows = await rowsPromise;
    if (!gate.isLatest(requestId)) return;
    commits.splice(0, commits.length, ...uniqueRowsById(rows));
  };

  const first = refresh(oldRows);
  await refresh(Promise.resolve([{ id: 'new' }, { id: 'new' }]));
  releaseOld([{ id: 'old' }, { id: 'old' }]);
  await first;
  assert.deepEqual(commits.map(row => row.id), ['new']);
  assert.deepEqual(uniqueRowsById([{ id: 'c1' }, { id: 'c1' }, { id: 'c2' }]).map(row => row.id), ['c1', 'c2']);
});

test('administration card requires a profile and confirmed admin role', () => {
  assert.equal(canShowAdminCard({ user: null, profile: null, hasAdminRole: false }), false);
  assert.equal(canShowAdminCard({ user: { id: 'member' }, profile: { username: 'member' }, hasAdminRole: false }), false);
  assert.equal(canShowAdminCard({ user: { id: 'admin' }, profile: { username: 'admin' }, hasAdminRole: true }), true);
});

test('photo upload feature flag prevents every upload call while disabled', async () => {
  assert.equal(PHOTO_UPLOAD_ENABLED, false);
  let calls = 0;
  const upload = async () => { calls++; };
  assert.equal(await uploadPhotosIfEnabled(PHOTO_UPLOAD_ENABLED, [new Blob(['photo'])], upload), false);
  assert.equal(calls, 0);
  assert.equal(await uploadPhotosIfEnabled(true, [], upload), false);
  assert.equal(calls, 0);
});

test('pending photos are signed only for moderator review, published photos are public', () => {
  assert.equal(canShowPostImages('pending'), false);
  assert.equal(canShowPostImages('pending', false), false);
  assert.equal(canShowPostImages('pending', true), true);
  assert.equal(canShowPostImages('published'), true);
  assert.equal(canShowPostImages('removed', true), false);
  assert.equal(canShowPostImages('rejected', true), false);
});

test('sale form amounts keep the same payload and displayed CHF value', () => {
  for (const [input, payload, displayed] of [
    ['222', 222, '222,00 CHF'],
    ['100', 100, '100,00 CHF'],
    ['19.90', 19.9, '19,90 CHF'],
  ]) {
    const result = createPostPayloadFromForm({ ...saleForm(input), price: input });
    assert.equal(result.ok, true);
    assert.equal(result.value.price_chf, payload);
    assert.equal(formatChfPrice(result.value.price_chf, 'ro'), displayed);
  }
});
