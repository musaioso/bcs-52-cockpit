'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Core = require('../src/core.js');
const Storage = require('../src/storage.js');
const Sync = require('../src/sync.js');
const ExamCore = require('../src/exam-core.js');
const { makeRaw } = require('./helpers.js');

const TOKEN_CONFIG = {
  namespace: 'bcs52-0123456789abcdef01234567',
  writeKey: 'a'.repeat(64),
  encKey: 'b'.repeat(64)
};

function completedState(meta, cardId, result, iso) {
  let state = Core.createInitialState(meta, '2026-12-19');
  return Core.completeCard(state, Core.flattenContent(makeRaw()), cardId, result, iso);
}

function examFixture() {
  const raw = makeRaw();
  const subject = raw.subjects.find((s) => s.id === 'bangla');
  const topic = subject.chapters[0].topics[0];
  const card = topic.cards[0];
  raw.questions = [1, 2, 3, 4, 5].map((n) => ({
    id: `bank-bangla-${String(n).padStart(3, '0')}`,
    subjectId: 'bangla',
    topicId: topic.id,
    cardId: card.id,
    patternId: card.patternId,
    q: `Sync fixture authored question ${n}: pick the right option.`,
    options: [`A${n}`, `B${n}`, `C${n}`, `D${n}`],
    answer: n % 4,
    explanation: `Option ${'ABCD'[n % 4]} is correct; the others are traps.`,
    sourceType: 'bcs-style',
    sourceYear: ''
  }));
  return { meta: raw.meta, content: Core.flattenContent(raw) };
}

function attemptState(fx, id, startIso, submitIso) {
  const fresh = Core.createInitialState(fx.meta, '2026-12-26');
  const blueprint = ExamCore.buildCustomBlueprint(fx.content, { bangla: 5 }).blueprint;
  const active = ExamCore.startExam(fx.content, fresh, blueprint, { nowIso: startIso, id, seed: id }).activeExam;
  return ExamCore.submitExam(active, fresh, { nowIso: submitIso, autoSubmitted: false }).state;
}

async function legacyEncryptV1(config, state, metaInfo) {
  const keyBytes = Uint8Array.from(config.encKey.match(/../g).map((hex) => parseInt(hex, 16)));
  const key = await crypto.subtle.importKey('raw', keyBytes, { name: 'AES-GCM' }, false, ['encrypt']);
  const payload = new TextEncoder().encode(JSON.stringify({ v: 1, state, meta: metaInfo }));
  const stream = new Blob([payload]).stream().pipeThrough(new CompressionStream('gzip'));
  const compressed = new Uint8Array(await new Response(stream).arrayBuffer());
  const iv = new Uint8Array(12);
  crypto.getRandomValues(iv);
  const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, compressed));
  const toB64u = (bytes) => {
    let binary = '';
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  };
  return { v: 1, alg: 'A256GCM', zip: 'gzip', iv: toB64u(iv), data: toB64u(cipher) };
}

test('sync token round-trips and rejects malformed values', () => {
  const token = Sync.buildToken(TOKEN_CONFIG);
  assert.match(token, /^v1\./);
  const parsed = Sync.parseToken(token);
  assert.deepEqual(parsed, TOKEN_CONFIG);
  for (const bad of ['', null, 'v1', 'v1.ns.key', 'v2.' + token.slice(3), 'v1.NS!.' + 'a'.repeat(64) + '.' + 'b'.repeat(64), 'v1.' + TOKEN_CONFIG.namespace + '.short.' + 'b'.repeat(64)]) {
    assert.equal(Sync.parseToken(bad), null, `rejects ${String(bad)}`);
  }
  const link = Sync.buildSyncLink('https://musaioso.github.io/bcs-52-cockpit/index.html#/today', token);
  assert.equal(link, `https://musaioso.github.io/bcs-52-cockpit/index.html#/settings?sync=${encodeURIComponent(token)}`);
});

test('mergeStates unions progress and history from two devices', () => {
  const raw = makeRaw();
  const meta = raw.meta;
  const local = completedState(meta, 'bangla-card-1', 'solid', '2026-12-19T10:00:00.000Z');
  const remote = completedState(meta, 'english-card-1', 'solid', '2026-12-19T11:00:00.000Z');
  const merged = Sync.mergeStates(meta, local, remote, { settingsUpdatedAt: 0, resetAt: 0 }, { settingsUpdatedAt: 0, resetAt: 0 });
  assert.deepEqual(Object.keys(merged.state.progress).sort(), ['bangla-card-1', 'english-card-1']);
  assert.equal(merged.state.progress['bangla-card-1'].status, 'done-solid');
  assert.equal(merged.state.progress['english-card-1'].status, 'done-solid');
  assert.equal(merged.state.history.length, 2);
  assert.deepEqual(merged.state.history.map((e) => e.at), ['2026-12-19T10:00:00.000Z', '2026-12-19T11:00:00.000Z']);
  assert.equal(merged.resetAt, 0);
  assert.equal(merged.state.version, 3);
  assert.deepEqual(merged.state.examAttempts, []);
  assert.deepEqual(merged.state.recall, { items: {} });
  assert.deepEqual(merged.state.bookmarks, { cards: {}, questions: {}, facts: {} });
  assert.deepEqual(merged.state.notes, {});
});

test('mergeStates picks the newer review state for the same card and dedupes shared history', () => {
  const raw = makeRaw();
  const meta = raw.meta;
  const content = Core.flattenContent(raw);
  let local = Core.createInitialState(meta, '2026-12-19');
  local = Core.completeCard(local, content, 'bangla-card-1', 'shaky', '2026-12-19T10:00:00.000Z');
  let remote = Core.createInitialState(meta, '2026-12-19');
  remote = Core.completeCard(remote, content, 'bangla-card-1', 'shaky', '2026-12-19T10:00:00.000Z');
  remote = Core.recordReview(remote, content, 'bangla-card-1', 'solid', '2026-12-21T10:00:00.000Z');
  const a = Sync.mergeStates(meta, local, remote, { settingsUpdatedAt: 0, resetAt: 0 }, { settingsUpdatedAt: 0, resetAt: 0 });
  const b = Sync.mergeStates(meta, remote, local, { settingsUpdatedAt: 0, resetAt: 0 }, { settingsUpdatedAt: 0, resetAt: 0 });
  assert.equal(a.state.progress['bangla-card-1'].status, 'done-solid');
  assert.equal(a.state.progress['bangla-card-1'].nextReviewAt, null);
  assert.equal(b.state.progress['bangla-card-1'].status, 'done-solid');
  assert.equal(Sync.sameState(a.state, b.state), true);
  assert.ok(a.state.history.length < local.history.length + remote.history.length + 1);
  const keys = a.state.history.map((e) => JSON.stringify(e));
  assert.equal(new Set(keys).size, keys.length, 'merged history has no duplicate events');
});

test('mergeStates resolves settings by newest timestamp with a deterministic tie-break', () => {
  const raw = makeRaw();
  const meta = raw.meta;
  const local = Core.createInitialState(meta, '2026-12-19');
  const remote = Core.createInitialState(meta, '2026-12-19');
  local.settings.normalCapacity = 2;
  remote.settings.normalCapacity = 5;
  const remoteNewer = Sync.mergeStates(meta, local, remote, { settingsUpdatedAt: 100, resetAt: 0 }, { settingsUpdatedAt: 200, resetAt: 0 });
  assert.equal(remoteNewer.state.settings.normalCapacity, 5);
  assert.equal(remoteNewer.settingsUpdatedAt, 200);
  const localNewer = Sync.mergeStates(meta, local, remote, { settingsUpdatedAt: 300, resetAt: 0 }, { settingsUpdatedAt: 200, resetAt: 0 });
  assert.equal(localNewer.state.settings.normalCapacity, 2);
  assert.equal(localNewer.settingsUpdatedAt, 300);
  const tie1 = Sync.mergeStates(meta, local, remote, { settingsUpdatedAt: 50, resetAt: 0 }, { settingsUpdatedAt: 50, resetAt: 0 });
  const tie2 = Sync.mergeStates(meta, remote, local, { settingsUpdatedAt: 50, resetAt: 0 }, { settingsUpdatedAt: 50, resetAt: 0 });
  assert.equal(tie1.state.settings.normalCapacity, tie2.state.settings.normalCapacity);
  assert.equal(tie1.settingsUpdatedAt, 50);
});

test('mergeStates applies resetAt and keeps only activity after the reset', () => {
  const raw = makeRaw();
  const meta = raw.meta;
  const content = Core.flattenContent(raw);
  let remote = Core.createInitialState(meta, '2026-12-19');
  remote = Core.completeCard(remote, content, 'bangla-card-1', 'solid', '2026-12-19T08:00:00.000Z');
  remote = Core.completeCard(remote, content, 'english-card-1', 'solid', '2026-12-19T11:00:00.000Z');
  const resetAt = Date.parse('2026-12-19T10:00:00.000Z');
  const local = Core.createInitialState(meta, '2026-12-19');
  const merged = Sync.mergeStates(meta, local, remote, { settingsUpdatedAt: resetAt, resetAt }, { settingsUpdatedAt: 0, resetAt: 0 });
  assert.equal(merged.resetAt, resetAt);
  assert.equal(merged.state.progress['bangla-card-1'], undefined);
  assert.ok(merged.state.progress['english-card-1']);
  assert.deepEqual(merged.state.history.map((e) => e.cardId), ['english-card-1']);
  const localAfter = Core.completeCard(local, content, 'math-card-1', 'solid', '2026-12-19T12:00:00.000Z');
  const merged2 = Sync.mergeStates(meta, localAfter, remote, { settingsUpdatedAt: resetAt, resetAt }, { settingsUpdatedAt: 0, resetAt: 0 });
  assert.ok(merged2.state.progress['math-card-1']);
  assert.equal(merged2.state.progress['bangla-card-1'], undefined);
});

test('state signatures ignore ordering but detect real changes', () => {
  const raw = makeRaw();
  const meta = raw.meta;
  const a = completedState(meta, 'bangla-card-1', 'solid', '2026-12-19T10:00:00.000Z');
  const b = JSON.parse(JSON.stringify(a));
  b.progress = { 'bangla-card-1': a.progress['bangla-card-1'] };
  b.history = a.history.slice().reverse();
  assert.equal(Sync.sameState(a, b), true);
  b.settings.normalCapacity = 4;
  assert.equal(Sync.sameState(a, b), false);
  const c = JSON.parse(JSON.stringify(a));
  const fx = examFixture();
  const withAttempt = attemptState(fx, 'att-state-sig', '2026-12-26T10:00:00.000Z', '2026-12-26T10:01:00.000Z');
  c.examAttempts = withAttempt.examAttempts;
  assert.equal(Sync.sameState(a, c), false);
  assert.equal(Sync.sameState(c, JSON.parse(JSON.stringify(c))), true);
});

test('mergeStates unions exam attempts by id, picks newer duplicates and filters pre-reset attempts', () => {
  const fx = examFixture();
  const meta = fx.meta;
  const local = attemptState(fx, 'att-local-01', '2026-12-26T10:00:00.000Z', '2026-12-26T10:01:00.000Z');
  const remote = attemptState(fx, 'att-remote-01', '2026-12-26T10:02:00.000Z', '2026-12-26T10:03:00.000Z');
  const merged = Sync.mergeStates(meta, local, remote, { settingsUpdatedAt: 0, resetAt: 0 }, { settingsUpdatedAt: 0, resetAt: 0 });
  assert.deepEqual(merged.state.examAttempts.map((a) => a.id), ['att-local-01', 'att-remote-01']);
  assert.equal(merged.state.examAttempts[1].answers.length, 5);
  assert.equal(merged.state.version, 3);

  const newer = JSON.parse(JSON.stringify(remote.examAttempts[0]));
  newer.submittedAt = '2026-12-26T10:04:00.000Z';
  const remoteNew = { ...remote, examAttempts: [newer] };
  const dupA = Sync.mergeStates(meta, remote, remoteNew, { settingsUpdatedAt: 0, resetAt: 0 }, { settingsUpdatedAt: 0, resetAt: 0 });
  const dupB = Sync.mergeStates(meta, remoteNew, remote, { settingsUpdatedAt: 0, resetAt: 0 }, { settingsUpdatedAt: 0, resetAt: 0 });
  assert.equal(dupA.state.examAttempts.length, 1);
  assert.equal(dupA.state.examAttempts[0].submittedAt, '2026-12-26T10:04:00.000Z');
  assert.deepEqual(dupA.state.examAttempts, dupB.state.examAttempts);

  const resetAt = Date.parse('2026-12-26T10:02:30.000Z');
  const afterReset = Sync.mergeStates(meta, local, remote, { settingsUpdatedAt: resetAt, resetAt }, { settingsUpdatedAt: 0, resetAt: 0 });
  assert.deepEqual(afterReset.state.examAttempts.map((a) => a.id), ['att-remote-01']);
});

test('decryptState reads a legacy v1 encrypted payload and writes v3 envelopes', async () => {
  const raw = makeRaw();
  const meta = raw.meta;
  const stateV1 = completedState(meta, 'bangla-card-1', 'solid', '2026-12-19T10:00:00.000Z');
  delete stateV1.examAttempts;
  stateV1.version = 1;
  const legacy = await legacyEncryptV1(TOKEN_CONFIG, stateV1, { settingsUpdatedAt: 11, resetAt: 0, savedAt: 22 });
  assert.equal(legacy.v, 1);
  const decrypted = await Sync.decryptState(TOKEN_CONFIG, legacy);
  assert.equal(decrypted.state.version, 1);
  assert.equal(decrypted.state.progress['bangla-card-1'].status, 'done-solid');
  assert.deepEqual(decrypted.meta, { settingsUpdatedAt: 11, resetAt: 0, savedAt: 22 });
  const migrated = Sync.mergeStates(meta, Core.createInitialState(meta, '2026-12-19'), decrypted.state, { settingsUpdatedAt: 0, resetAt: 0 }, decrypted.meta);
  assert.equal(migrated.state.version, 3);
  assert.deepEqual(migrated.state.examAttempts, []);
  assert.ok(migrated.state.progress['bangla-card-1']);
  const fresh = await Sync.encryptState(TOKEN_CONFIG, migrated.state, { settingsUpdatedAt: 11, resetAt: 0, savedAt: 33 });
  assert.equal(fresh.v, 3);
});

test('encryptState/decryptState round-trip and fail on wrong key or tampering', async () => {
  const raw = makeRaw();
  const meta = raw.meta;
  const content = Core.flattenContent(raw);
  let state = Core.createInitialState(meta, '2026-12-19');
  const ids = content.cards.map((c) => c.id);
  ids.slice(0, 200).forEach((id, i) => {
    state = Core.completeCard(state, content, id, i % 5 === 0 ? 'shaky' : 'solid', `2026-12-${String(1 + (i % 19)).padStart(2, '0')}T10:${String(i % 60).padStart(2, '0')}:00.000Z`);
  });
  const envelope = await Sync.encryptState(TOKEN_CONFIG, state, { settingsUpdatedAt: 1234, resetAt: 5678, savedAt: 9999 });
  assert.equal(envelope.v, 3);
  assert.equal(envelope.alg, 'A256GCM');
  assert.ok(envelope.iv && envelope.data);
  assert.ok(JSON.stringify(envelope).length < 60000, 'large state compresses under the sync payload limit');
  const decrypted = await Sync.decryptState(TOKEN_CONFIG, JSON.parse(JSON.stringify(envelope)));
  assert.equal(Sync.sameState(decrypted.state, state), true);
  assert.deepEqual(decrypted.meta, { settingsUpdatedAt: 1234, resetAt: 5678, savedAt: 9999 });
  await assert.rejects(() => Sync.decryptState({ ...TOKEN_CONFIG, encKey: 'c'.repeat(64) }, envelope));
  const tampered = { ...envelope, data: envelope.data.slice(0, -4) + (envelope.data.endsWith('AAAA') ? 'BBBB' : 'AAAA') };
  await assert.rejects(() => Sync.decryptState(TOKEN_CONFIG, tampered));
});

function fakeResponse(status, body) {
  const text = body === undefined ? '' : JSON.stringify(body);
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => JSON.parse(text),
    text: async () => text
  };
}

function createFakeMantle() {
  const keys = new Map();
  const entries = new Map();
  let offline = false;
  let claimCount = 0;
  return {
    setOffline(value) { offline = value; },
    stored(namespace) { return entries.has(namespace) ? JSON.parse(JSON.stringify(entries.get(namespace))) : null; },
    setStored(namespace, envelope) { entries.set(namespace, JSON.parse(JSON.stringify(envelope))); },
    keys,
    fetch: async (url, options = {}) => {
      if (offline) throw new TypeError('Failed to fetch');
      const parsed = new URL(url);
      const path = parsed.pathname.replace(/^\/v2\/?/, '');
      const parts = path.split('/');
      if (parts[0] === 'claim') {
        const namespace = decodeURIComponent(parts[1] || '');
        claimCount++;
        const key = 'a'.repeat(24) + String(claimCount).padStart(8, '0');
        keys.set(namespace, key);
        return fakeResponse(201, { success: true, namespace, key });
      }
      const namespace = decodeURIComponent(parts[0] || '');
      const key = options.headers && (options.headers['X-Mantle-Key'] || options.headers['x-mantle-key']);
      if (keys.get(namespace) !== key) return fakeResponse(401, { error: 'Unauthorized' });
      const method = (options.method || 'GET').toUpperCase();
      if (method === 'POST') {
        entries.set(namespace, JSON.parse(options.body));
        return fakeResponse(200, { success: true });
      }
      if (method !== 'GET') return fakeResponse(405, { error: 'Method not allowed' });
      if (!entries.has(namespace)) return fakeResponse(404, { error: 'Path not found' });
      return fakeResponse(200, entries.get(namespace));
    }
  };
}

function createDevice(fake, meta, state, clockRef) {
  const backend = Storage.memoryBackend();
  const configStore = Storage.createStore(backend, Sync.CONFIG_KEY);
  let currentState = state;
  const statuses = [];
  const manager = Sync.createManager({
    store: configStore,
    meta,
    getState: () => currentState,
    applyState: (next) => { currentState = next; },
    fetchImpl: fake.fetch,
    apiBase: 'https://sync.test/v2',
    clock: () => clockRef.value,
    onStatus: (ui) => statuses.push(ui.status)
  });
  return {
    manager,
    get state() { return currentState; },
    set state(next) { currentState = next; },
    configStore,
    statuses
  };
}

test('sync manager creates a private namespace, pushes, pairs and merges across devices', async () => {
  const raw = makeRaw();
  const meta = raw.meta;
  const content = Core.flattenContent(raw);
  const fake = createFakeMantle();
  const clockA = { value: Date.parse('2026-12-19T10:00:00.000Z') };
  const clockB = { value: Date.parse('2026-12-19T10:05:00.000Z') };

  let stateA = Core.completeCard(Core.createInitialState(meta, '2026-12-19'), content, 'bangla-card-1', 'solid', '2026-12-19T10:00:00.000Z');
  const deviceA = createDevice(fake, meta, stateA, clockA);
  const enabled = await deviceA.manager.enable();
  assert.equal(enabled.ok, true);
  const token = enabled.token;
  assert.ok(Sync.parseToken(token));
  assert.equal(deviceA.manager.isConfigured(), true);
  assert.ok(deviceA.configStore.load(), 'config is persisted to storage');
  const firstPull = await deviceA.manager.syncNow();
  assert.equal(firstPull.ok, true, JSON.stringify(firstPull));
  const configA = Sync.parseToken(token);
  assert.ok(fake.stored(configA.namespace), 'encrypted envelope uploaded');
  const uploaded = fake.stored(configA.namespace);
  assert.equal(uploaded.v, 3);
  assert.equal(uploaded.alg, 'A256GCM');
  assert.equal(JSON.stringify(uploaded).includes('bangla-card-1'), false, 'uploaded payload is encrypted');
  assert.equal(deviceA.manager.getUi().status, 'synced');
  assert.ok(deviceA.manager.getSyncLink('https://musaioso.github.io/bcs-52-cockpit/index.html').includes('#/settings?sync='));

  clockB.value = Date.parse('2026-12-19T10:06:00.000Z');
  let stateB = Core.completeCard(Core.createInitialState(meta, '2026-12-19'), content, 'english-card-1', 'shaky', '2026-12-19T10:06:00.000Z');
  const deviceB = createDevice(fake, meta, stateB, clockB);
  const adopted = deviceB.manager.adoptToken(token);
  assert.equal(adopted.ok, true);
  const bPull = await deviceB.manager.syncNow();
  assert.equal(bPull.ok, true);
  assert.ok(deviceB.state.progress['bangla-card-1'], 'device B received A progress');
  assert.ok(deviceB.state.progress['english-card-1'], 'device B kept its own progress');
  assert.equal(deviceB.state.progress['english-card-1'].status, 'done-needs-pass');

  clockA.value = Date.parse('2026-12-19T10:07:00.000Z');
  const aSecond = await deviceA.manager.syncNow();
  assert.equal(aSecond.ok, true);
  assert.ok(deviceA.state.progress['english-card-1'], 'device A pulled B progress');
  assert.equal(deviceA.state.progress['bangla-card-1'].status, 'done-solid');
  const aSnapshot = JSON.stringify(deviceA.state);
  const aNoop = await deviceA.manager.syncNow();
  assert.equal(aNoop.ok, true);
  assert.equal(JSON.stringify(deviceA.state), aSnapshot);
});

test('sync manager propagates settings, resets and recovers from offline failures', async () => {
  const raw = makeRaw();
  const meta = raw.meta;
  const content = Core.flattenContent(raw);
  const fake = createFakeMantle();
  const clock = { value: Date.parse('2026-12-19T10:00:00.000Z') };
  let stateA = completedState(meta, 'bangla-card-1', 'solid', '2026-12-19T09:00:00.000Z');
  const deviceA = createDevice(fake, meta, stateA, clock);
  const enabled = await deviceA.manager.enable();
  await deviceA.manager.syncNow();
  let stateB = Core.createInitialState(meta, '2026-12-19');
  const deviceB = createDevice(fake, meta, stateB, clock);
  deviceB.manager.adoptToken(enabled.token);
  await deviceB.manager.syncNow();
  assert.ok(deviceB.state.progress['bangla-card-1']);

  clock.value += 1000;
  deviceA.state.settings.normalCapacity = 5;
  deviceA.manager.noteSettingsChanged();
  await deviceA.manager.syncNow();
  await deviceB.manager.syncNow();
  assert.equal(deviceB.state.settings.normalCapacity, 5);

  clock.value += 1000;
  deviceA.manager.disconnect();
  assert.equal(deviceA.manager.isConfigured(), false);
  assert.equal(deviceA.manager.getUi().status, 'off');

  clock.value += 1000;
  fake.setOffline(true);
  deviceB.state = Core.completeCard(deviceB.state, content, 'english-card-1', 'solid', '2026-12-19T10:03:00.000Z');
  const offlineResult = await deviceB.manager.syncNow();
  assert.equal(offlineResult.ok, false);
  assert.equal(deviceB.manager.getUi().status, 'offline');
  assert.equal(deviceB.state.progress['english-card-1'].status, 'done-solid');
  fake.setOffline(false);
  clock.value += 1000;
  const onlineResult = await deviceB.manager.syncNow();
  assert.equal(onlineResult.ok, true);
  assert.equal(deviceB.manager.getUi().status, 'synced');

  // Reset on device B: remote old progress is superseded by resetAt.
  clock.value = Date.parse('2026-12-19T11:00:00.000Z');
  deviceB.state = Core.createInitialState(meta, '2026-12-19');
  deviceB.manager.noteReset();
  const resetSync = await deviceB.manager.syncNow();
  assert.equal(resetSync.ok, true);
  const deviceC = createDevice(fake, meta, Core.createInitialState(meta, '2026-12-19'), clock);
  deviceC.manager.adoptToken(enabled.token);
  await deviceC.manager.syncNow();
  assert.equal(deviceC.state.progress['bangla-card-1'], undefined, 'old remote progress removed after reset');
  assert.equal(deviceC.state.progress['english-card-1'], undefined, 'other old remote progress removed after reset');
});
