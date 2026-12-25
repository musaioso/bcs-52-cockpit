(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./core.js'), require('./exam-core.js'));
  else root.BCSSync = factory(root.BCSCore, root.BCSExamCore);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Core, ExamCore) {
  'use strict';

  const CONFIG_KEY = 'bcs52-sync-v1';
  const DEFAULT_API_BASE = 'https://mantledb.sh/v2';
  const TOKEN_VERSION = 'v1';
  const NAMESPACE_RE = /^[a-z0-9][a-z0-9-]{2,62}$/;
  const KEY_RE = /^[a-z0-9]{16,128}$/;

  function isObj(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function isText(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }

  function toSafeTimestamp(value) {
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? Math.floor(number) : 0;
  }

  function getCrypto() {
    return typeof globalThis !== 'undefined' && globalThis.crypto ? globalThis.crypto : null;
  }

  function bytesToHex(bytes) {
    let hex = '';
    for (let i = 0; i < bytes.length; i++) hex += bytes[i].toString(16).padStart(2, '0');
    return hex;
  }

  function hexToBytes(hex) {
    if (typeof hex !== 'string' || hex.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(hex)) return null;
    const out = new Uint8Array(hex.length / 2);
    for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
    return out;
  }

  function randomHex(byteCount) {
    const cryptoObj = getCrypto();
    if (!cryptoObj || typeof cryptoObj.getRandomValues !== 'function') {
      throw new Error('This browser does not support secure sync.');
    }
    const bytes = new Uint8Array(byteCount);
    cryptoObj.getRandomValues(bytes);
    return bytesToHex(bytes);
  }

  function generateNamespace() {
    return 'bcs52-' + randomHex(12);
  }

  function generateEncKey() {
    return randomHex(32);
  }

  function parseToken(token) {
    if (typeof token !== 'string') return null;
    const parts = token.trim().split('.');
    if (parts.length !== 4 || parts[0] !== TOKEN_VERSION) return null;
    const namespace = parts[1];
    const writeKey = parts[2];
    const encKey = parts[3];
    if (!NAMESPACE_RE.test(namespace) || !KEY_RE.test(writeKey) || !KEY_RE.test(encKey)) return null;
    if (encKey.length !== 64) return null;
    return { namespace, writeKey, encKey };
  }

  function buildToken(config) {
    const candidate = {
      namespace: config && config.namespace,
      writeKey: config && config.writeKey,
      encKey: config && config.encKey
    };
    const token = [TOKEN_VERSION, candidate.namespace, candidate.writeKey, candidate.encKey].join('.');
    if (!parseToken(token)) throw new Error('Sync credentials are invalid.');
    return token;
  }

  function buildSyncLink(baseUrl, token) {
    const base = String(baseUrl || '').split('#')[0];
    return `${base}#/settings?sync=${encodeURIComponent(token)}`;
  }

  function bytesToBase64Url(bytes) {
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function base64UrlToBytes(text) {
    if (typeof text !== 'string' || !/^[A-Za-z0-9_-]+$/.test(text)) throw new Error('Invalid sync data.');
    const base64 = text.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(padded);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
    return out;
  }

  async function compressBytes(bytes) {
    if (typeof CompressionStream === 'undefined') return { bytes, zip: 'none' };
    try {
      const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'));
      const buffer = await new Response(stream).arrayBuffer();
      return { bytes: new Uint8Array(buffer), zip: 'gzip' };
    } catch (_error) {
      return { bytes, zip: 'none' };
    }
  }

  async function decompressBytes(bytes, zip) {
    if (zip === 'none') return bytes;
    if (zip !== 'gzip') throw new Error('Unsupported compression in synced data.');
    if (typeof DecompressionStream === 'undefined') {
      throw new Error('This browser cannot read compressed sync data.');
    }
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const buffer = await new Response(stream).arrayBuffer();
    return new Uint8Array(buffer);
  }

  async function importAesKey(encKey, usages) {
    const cryptoObj = getCrypto();
    if (!cryptoObj || !cryptoObj.subtle) throw new Error('This browser does not support secure sync encryption.');
    const rawKey = hexToBytes(encKey);
    if (!rawKey || rawKey.length !== 32) throw new Error('Invalid sync key.');
    return cryptoObj.subtle.importKey('raw', rawKey, { name: 'AES-GCM' }, false, usages);
  }

  async function encryptState(config, state, metaInfo) {
    const cryptoObj = getCrypto();
    if (!cryptoObj || !cryptoObj.subtle) throw new Error('This browser does not support secure sync encryption.');
    const key = await importAesKey(config.encKey, ['encrypt']);
    const info = isObj(metaInfo) ? metaInfo : {};
    const payload = JSON.stringify({
      v: 3,
      state,
      meta: {
        settingsUpdatedAt: toSafeTimestamp(info.settingsUpdatedAt),
        resetAt: toSafeTimestamp(info.resetAt),
        savedAt: toSafeTimestamp(info.savedAt)
      }
    });
    const compressed = await compressBytes(new TextEncoder().encode(payload));
    const iv = new Uint8Array(12);
    cryptoObj.getRandomValues(iv);
    const cipher = new Uint8Array(await cryptoObj.subtle.encrypt({ name: 'AES-GCM', iv }, key, compressed.bytes));
    return {
      v: 3,
      alg: 'A256GCM',
      zip: compressed.zip,
      iv: bytesToBase64Url(iv),
      data: bytesToBase64Url(cipher)
    };
  }

  async function decryptState(config, envelope) {
    if (!isObj(envelope) || (envelope.v !== 1 && envelope.v !== 2 && envelope.v !== 3) || envelope.alg !== 'A256GCM' || !isText(envelope.iv) || !isText(envelope.data)) {
      throw new Error('Synced data has an unsupported format.');
    }
    let key;
    try {
      key = await importAesKey(config.encKey, ['decrypt']);
    } catch (error) {
      throw error;
    }
    try {
      const iv = base64UrlToBytes(envelope.iv);
      const cipher = base64UrlToBytes(envelope.data);
      const plain = new Uint8Array(await getCrypto().subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher));
      const decompressed = await decompressBytes(plain, envelope.zip || 'none');
      const payload = JSON.parse(new TextDecoder().decode(decompressed));
      if (!isObj(payload) || (payload.v !== 1 && payload.v !== 2 && payload.v !== 3) || !isObj(payload.state)) {
        throw new Error('bad payload');
      }
      const meta = isObj(payload.meta) ? payload.meta : {};
      return {
        state: payload.state,
        meta: {
          settingsUpdatedAt: toSafeTimestamp(meta.settingsUpdatedAt),
          resetAt: toSafeTimestamp(meta.resetAt),
          savedAt: toSafeTimestamp(meta.savedAt)
        }
      };
    } catch (error) {
      if (error && /secure sync|Invalid sync key/i.test(error.message || '')) throw error;
      throw new Error('Synced data could not be decrypted with this device key.');
    }
  }

  function historyKey(event) {
    if (!isObj(event)) return JSON.stringify(event);
    const at = typeof event.at === 'string' ? event.at : '';
    const day = typeof event.day === 'string' ? event.day : '';
    if (event.kind === 'drill') {
      return [
        'd', at, day,
        Array.isArray(event.cardIds) ? event.cardIds.join(',') : '',
        Array.isArray(event.missedCardIds) ? event.missedCardIds.join(',') : '',
        String(event.correctCount), String(event.total)
      ].join('|');
    }
    return ['c', at, day, String(event.kind || ''), String(event.cardId || ''), String(event.result || '')].join('|');
  }

  function canonicalEvent(event) {
    if (!isObj(event)) return event;
    if (event.kind === 'drill') {
      return {
        at: event.at,
        day: event.day,
        kind: event.kind,
        cardIds: Array.isArray(event.cardIds) ? event.cardIds.slice() : [],
        missedCardIds: Array.isArray(event.missedCardIds) ? event.missedCardIds.slice() : [],
        correctCount: event.correctCount,
        total: event.total
      };
    }
    return {
      at: event.at,
      day: event.day,
      kind: event.kind,
      cardId: event.cardId,
      result: event.result
    };
  }

  function compareHistory(a, b) {
    const atA = a && typeof a.at === 'string' ? a.at : '';
    const atB = b && typeof b.at === 'string' ? b.at : '';
    if (atA !== atB) return atA < atB ? -1 : 1;
    const keyA = historyKey(a);
    const keyB = historyKey(b);
    return keyA < keyB ? -1 : keyA > keyB ? 1 : 0;
  }

  function canonicalHistory(events) {
    const map = new Map();
    if (!Array.isArray(events)) return [];
    for (const event of events) {
      const canonical = canonicalEvent(event);
      const key = historyKey(canonical);
      if (!map.has(key)) map.set(key, canonical);
    }
    return Array.from(map.values()).sort(compareHistory);
  }

  function stateSignature(state) {
    const source = isObj(state) ? state : {};
    const settings = isObj(source.settings) ? source.settings : {};
    const progress = isObj(source.progress) ? source.progress : {};
    const progressEntries = Object.keys(progress).sort().map((cardId) => [cardId, progress[cardId]]);
    const attempts = ExamCore
      ? ExamCore.normalizeAttemptList(source.examAttempts, 0)
      : (Array.isArray(source.examAttempts) ? source.examAttempts.slice() : []);
    const recall = isObj(source.recall) && isObj(source.recall.items) ? source.recall.items : {};
    const recallEntries = Object.keys(recall).sort().map((itemId) => [itemId, recall[itemId]]);
    const bookmarks = isObj(source.bookmarks) ? source.bookmarks : {};
    const bookmarkEntries = ['cards', 'questions', 'facts'].map((kind) => {
      const group = isObj(bookmarks[kind]) ? bookmarks[kind] : {};
      return [kind, Object.keys(group).sort().map((id) => [id, group[id]])];
    });
    const notes = isObj(source.notes) ? source.notes : {};
    const noteEntries = Object.keys(notes).sort().map((key) => [key, notes[key]]);
    return JSON.stringify({
      version: 3,
      settings: {
        examDate: settings.examDate,
        normalCapacity: settings.normalCapacity,
        bufferDays: settings.bufferDays,
        profileTags: Array.isArray(settings.profileTags) ? settings.profileTags.slice() : [],
        displayLanguage: settings.displayLanguage === 'bn-first' ? 'bn-first' : 'en'
      },
      progress: progressEntries,
      history: canonicalHistory(source.history),
      examAttempts: attempts,
      recall: recallEntries,
      bookmarks: bookmarkEntries,
      notes: noteEntries
    });
  }

  function sameState(a, b) {
    return stateSignature(a) === stateSignature(b);
  }

  function progressRecency(entry) {
    if (!isObj(entry)) return 0;
    let latest = 0;
    for (const field of ['lastReviewedAt', 'completedAt']) {
      const parsed = Date.parse(entry[field]);
      if (Number.isFinite(parsed) && parsed > latest) latest = parsed;
    }
    return latest;
  }

  function pickProgress(localEntry, remoteEntry) {
    if (!localEntry) return remoteEntry ? { ...remoteEntry } : null;
    if (!remoteEntry) return { ...localEntry };
    const localTime = progressRecency(localEntry);
    const remoteTime = progressRecency(remoteEntry);
    if (localTime !== remoteTime) return localTime > remoteTime ? { ...localEntry } : { ...remoteEntry };
    const localStep = Number.isInteger(localEntry.reviewStep) ? localEntry.reviewStep : 0;
    const remoteStep = Number.isInteger(remoteEntry.reviewStep) ? remoteEntry.reviewStep : 0;
    if (localStep !== remoteStep) return localStep > remoteStep ? { ...localEntry } : { ...remoteEntry };
    const localShaky = localEntry.status === 'done-needs-pass' ? 1 : 0;
    const remoteShaky = remoteEntry.status === 'done-needs-pass' ? 1 : 0;
    if (localShaky !== remoteShaky) return localShaky > remoteShaky ? { ...localEntry } : { ...remoteEntry };
    return JSON.stringify(localEntry) >= JSON.stringify(remoteEntry) ? { ...localEntry } : { ...remoteEntry };
  }

  function pickTimestamped(a, b, timeField) {
    if (!a) return b ? { ...b } : null;
    if (!b) return { ...a };
    const ta = Date.parse(a[timeField]);
    const tb = Date.parse(b[timeField]);
    const va = Number.isFinite(ta) ? ta : 0;
    const vb = Number.isFinite(tb) ? tb : 0;
    if (va !== vb) return va > vb ? { ...a } : { ...b };
    const ja = JSON.stringify(a);
    const jb = JSON.stringify(b);
    return ja >= jb ? { ...a } : { ...b };
  }

  function mergeStates(meta, localState, remoteState, localInfo, remoteInfo) {
    const local = Core.sanitizeState(meta, localState);
    const remote = Core.sanitizeState(meta, remoteState);
    const localMeta = isObj(localInfo) ? localInfo : {};
    const remoteMeta = isObj(remoteInfo) ? remoteInfo : {};
    const localSettingsAt = toSafeTimestamp(localMeta.settingsUpdatedAt);
    const remoteSettingsAt = toSafeTimestamp(remoteMeta.settingsUpdatedAt);
    const resetAt = Math.max(toSafeTimestamp(localMeta.resetAt), toSafeTimestamp(remoteMeta.resetAt));

    const localSettingsKey = JSON.stringify(local.settings);
    const remoteSettingsKey = JSON.stringify(remote.settings);
    let useRemoteSettings = remoteSettingsAt > localSettingsAt;
    if (remoteSettingsAt === localSettingsAt && remoteSettingsKey > localSettingsKey) useRemoteSettings = true;
    const settings = useRemoteSettings ? remote.settings : local.settings;
    const settingsUpdatedAt = Math.max(localSettingsAt, remoteSettingsAt);

    const keepAfterReset = (entry) => resetAt <= 0 || progressRecency(entry) > resetAt;
    const progress = {};
    const cardIds = Array.from(new Set([...Object.keys(local.progress), ...Object.keys(remote.progress)])).sort();
    for (const cardId of cardIds) {
      const localEntry = local.progress[cardId] && keepAfterReset(local.progress[cardId]) ? local.progress[cardId] : null;
      const remoteEntry = remote.progress[cardId] && keepAfterReset(remote.progress[cardId]) ? remote.progress[cardId] : null;
      const chosen = pickProgress(localEntry, remoteEntry);
      if (chosen) progress[cardId] = chosen;
    }

    const historyMap = new Map();
    for (const events of [local.history, remote.history]) {
      if (!Array.isArray(events)) continue;
      for (const event of events) {
        if (resetAt > 0) {
          const at = isObj(event) ? Date.parse(event.at) : NaN;
          if (!Number.isFinite(at) || at <= resetAt) continue;
        }
        const canonical = canonicalEvent(event);
        const key = historyKey(canonical);
        if (!historyMap.has(key)) historyMap.set(key, canonical);
      }
    }
    const history = Array.from(historyMap.values()).sort(compareHistory);
    const examAttempts = ExamCore
      ? ExamCore.mergeAttemptLists(local.examAttempts, remote.examAttempts, resetAt)
      : [];

    const afterReset = (entry, timeField) => {
      if (!isObj(entry)) return false;
      if (resetAt <= 0) return true;
      const at = Date.parse(entry[timeField]);
      return Number.isFinite(at) && at > resetAt;
    };

    const recallItems = {};
    const localRecall = isObj(local.recall) && isObj(local.recall.items) ? local.recall.items : {};
    const remoteRecall = isObj(remote.recall) && isObj(remote.recall.items) ? remote.recall.items : {};
    const recallIds = Array.from(new Set([...Object.keys(localRecall), ...Object.keys(remoteRecall)])).sort();
    for (const itemId of recallIds) {
      const localEntry = afterReset(localRecall[itemId], 'lastReviewedAt') ? localRecall[itemId] : null;
      const remoteEntry = afterReset(remoteRecall[itemId], 'lastReviewedAt') ? remoteRecall[itemId] : null;
      const chosen = pickTimestamped(localEntry, remoteEntry, 'lastReviewedAt');
      if (chosen) recallItems[itemId] = chosen;
    }

    const bookmarks = { cards: {}, questions: {}, facts: {} };
    for (const kind of ['cards', 'questions', 'facts']) {
      const localGroup = isObj(local.bookmarks) && isObj(local.bookmarks[kind]) ? local.bookmarks[kind] : {};
      const remoteGroup = isObj(remote.bookmarks) && isObj(remote.bookmarks[kind]) ? remote.bookmarks[kind] : {};
      const ids = Array.from(new Set([...Object.keys(localGroup), ...Object.keys(remoteGroup)])).sort();
      for (const id of ids) {
        const localEntry = afterReset(localGroup[id], 'at') ? localGroup[id] : null;
        const remoteEntry = afterReset(remoteGroup[id], 'at') ? remoteGroup[id] : null;
        const chosen = pickTimestamped(localEntry, remoteEntry, 'at');
        if (chosen) bookmarks[kind][id] = chosen;
      }
    }

    const notes = {};
    const localNotes = isObj(local.notes) ? local.notes : {};
    const remoteNotes = isObj(remote.notes) ? remote.notes : {};
    const noteKeys = Array.from(new Set([...Object.keys(localNotes), ...Object.keys(remoteNotes)])).sort();
    for (const key of noteKeys) {
      const localEntry = afterReset(localNotes[key], 'updatedAt') ? localNotes[key] : null;
      const remoteEntry = afterReset(remoteNotes[key], 'updatedAt') ? remoteNotes[key] : null;
      const chosen = pickTimestamped(localEntry, remoteEntry, 'updatedAt');
      if (chosen) notes[key] = chosen;
    }

    const state = Core.sanitizeState(meta, {
      version: 3,
      settings,
      progress,
      history,
      examAttempts,
      recall: { items: recallItems },
      bookmarks,
      notes
    });
    return { state, settingsUpdatedAt, resetAt };
  }

  function normalizeApiBase(apiBase) {
    return String(apiBase || DEFAULT_API_BASE).replace(/\/+$/, '');
  }

  function defaultFetch() {
    return typeof fetch === 'function' ? fetch.bind(globalThis) : null;
  }

  async function fetchWithTimeout(fetchImpl, url, options, timeoutMs) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs || 12000) : null;
    try {
      return await fetchImpl(url, controller ? { ...options, signal: controller.signal } : options);
    } catch (error) {
      if (error && (error.name === 'AbortError' || /aborted/i.test(error.message || ''))) {
        const timeoutError = new Error('Sync timed out.');
        timeoutError.offline = true;
        throw timeoutError;
      }
      const networkError = new Error(error && error.message ? error.message : 'Network error');
      networkError.offline = true;
      throw networkError;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function claimNamespace(apiBase, namespace, options) {
    const opts = isObj(options) ? options : {};
    const fetchImpl = opts.fetchImpl || defaultFetch();
    if (!fetchImpl) throw new Error('Network is not available.');
    const url = `${normalizeApiBase(opts.apiBase || apiBase)}/claim/${encodeURIComponent(namespace)}`;
    const response = await fetchWithTimeout(fetchImpl, url, { method: 'GET', cache: 'no-store' }, opts.timeoutMs);
    let data = null;
    try { data = await response.json(); } catch (_error) {}
    if (!response.ok || !isObj(data) || data.success !== true || !isText(data.key)) {
      const error = new Error(isObj(data) && isText(data.message) ? data.message : `Could not create sync group (${response.status}).`);
      error.status = response.status;
      throw error;
    }
    return data.key;
  }

  async function readError(response) {
    try {
      const data = await response.json();
      if (isObj(data)) return data.message || data.error || `Sync service error (${response.status}).`;
    } catch (_error) {}
    return `Sync service error (${response.status}).`;
  }

  async function getRemoteEnvelope(apiBase, config, options) {
    const fetchImpl = options.fetchImpl;
    const url = `${normalizeApiBase(apiBase)}/${encodeURIComponent(config.namespace)}/state`;
    const response = await fetchWithTimeout(fetchImpl, url, {
      method: 'GET',
      cache: 'no-store',
      headers: { 'X-Mantle-Key': config.writeKey }
    }, options.timeoutMs);
    if (response.status === 404) return null;
    if (!response.ok) {
      const error = new Error(response.status === 401 ? 'Sync key was not accepted.' : await readError(response));
      error.status = response.status;
      error.offline = false;
      throw error;
    }
    try {
      const data = await response.json();
      if (!isObj(data)) throw new Error('bad response');
      return data;
    } catch (_error) {
      const error = new Error('Sync service returned unreadable data.');
      error.status = response.status;
      throw error;
    }
  }

  async function putRemoteEnvelope(apiBase, config, envelope, options) {
    const fetchImpl = options.fetchImpl;
    const url = `${normalizeApiBase(apiBase)}/${encodeURIComponent(config.namespace)}/state`;
    const response = await fetchWithTimeout(fetchImpl, url, {
      method: 'POST',
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        'X-Mantle-Key': config.writeKey
      },
      body: JSON.stringify(envelope)
    }, options.timeoutMs);
    if (!response.ok) {
      const error = new Error(response.status === 401 ? 'Sync key was not accepted.' : await readError(response));
      error.status = response.status;
      error.offline = false;
      throw error;
    }
    return true;
  }

  function sanitizeStoredConfig(candidate, fallbackBase) {
    if (!isObj(candidate) || candidate.version !== 1) return null;
    const namespace = typeof candidate.namespace === 'string' ? candidate.namespace : '';
    const writeKey = typeof candidate.writeKey === 'string' ? candidate.writeKey : '';
    const encKey = typeof candidate.encKey === 'string' ? candidate.encKey : '';
    const probe = `${TOKEN_VERSION}.${namespace}.${writeKey}.${encKey}`;
    if (!parseToken(probe)) return null;
    return {
      version: 1,
      namespace,
      writeKey,
      encKey,
      apiBase: normalizeApiBase(candidate.apiBase || fallbackBase),
      settingsUpdatedAt: toSafeTimestamp(candidate.settingsUpdatedAt),
      resetAt: toSafeTimestamp(candidate.resetAt),
      lastSyncedAt: candidate.lastSyncedAt === null || candidate.lastSyncedAt === undefined
        ? null
        : toSafeTimestamp(candidate.lastSyncedAt)
    };
  }

  function loadConfig(store, fallbackBase) {
    if (!store || typeof store.load !== 'function') return null;
    let raw = null;
    try { raw = store.load(); } catch (_error) { return null; }
    if (!raw) return null;
    try {
      return sanitizeStoredConfig(JSON.parse(raw), fallbackBase);
    } catch (_error) {
      return null;
    }
  }

  function formatTime(ms) {
    try {
      return new Date(ms).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
    } catch (_error) {
      try { return new Date(ms).toISOString().slice(11, 16); } catch (_inner) { return ''; }
    }
  }

  function statusText(status, lastError, lastSyncedAt) {
    if (status === 'syncing') return 'On — syncing now…';
    if (status === 'synced') {
      return lastSyncedAt
        ? `On — automatic sync is active. Last synced ${formatTime(lastSyncedAt)}.`
        : 'On — automatic sync is active.';
    }
    if (status === 'offline') return 'On — offline right now. Changes stay on this device and sync when the connection returns.';
    if (status === 'error') {
      return `On — sync could not finish${lastError ? `: ${lastError}` : ''}. Local progress is safe; it will retry.`;
    }
    if (status === 'idle') {
      return lastSyncedAt
        ? `On — automatic sync is active. Last synced ${formatTime(lastSyncedAt)}.`
        : 'On — automatic sync is active. Waiting for the first sync.';
    }
    return 'Off — progress is saved in this browser only.';
  }

  function createSyncManager(options) {
    const opts = isObj(options) ? options : {};
    if (!opts.store || typeof opts.store.load !== 'function' || typeof opts.store.save !== 'function') {
      throw new Error('Sync manager needs a config store.');
    }
    const meta = opts.meta || {};
    const getState = typeof opts.getState === 'function' ? opts.getState : () => opts.state;
    const applyState = typeof opts.applyState === 'function' ? opts.applyState : () => {};
    const fetchImpl = opts.fetchImpl || defaultFetch();
    const clock = typeof opts.clock === 'function' ? opts.clock : () => Date.now();
    const apiBase = normalizeApiBase(opts.apiBase || DEFAULT_API_BASE);
    const timeoutMs = Number(opts.timeoutMs) > 0 ? Number(opts.timeoutMs) : 12000;
    const onStatus = typeof opts.onStatus === 'function' ? opts.onStatus : () => {};
    const store = opts.store;

    let config = loadConfig(store, apiBase);
    let status = config ? (config.lastSyncedAt ? 'synced' : 'idle') : 'off';
    let lastError = '';
    let activePromise = null;
    let again = false;
    let timer = null;

    function saveConfig() {
      if (!config) return false;
      try { return store.save(JSON.stringify(config)); } catch (_error) { return false; }
    }

    function getUi() {
      const configured = Boolean(config);
      const effective = configured ? status : 'off';
      return {
        configured,
        status: effective,
        statusText: statusText(effective, lastError, configured ? config.lastSyncedAt : null),
        token: configured ? buildToken(config) : '',
        lastSyncedAt: configured ? config.lastSyncedAt || null : null
      };
    }

    function notifyStatus() {
      try { onStatus(getUi()); } catch (_error) {}
    }

    function ensureCryptoSupport() {
      const cryptoObj = getCrypto();
      if (!cryptoObj || !cryptoObj.subtle || typeof cryptoObj.getRandomValues !== 'function') {
        throw new Error('This browser does not support secure sync.');
      }
      if (!fetchImpl) throw new Error('Network is not available.');
    }

    async function enable() {
      ensureCryptoSupport();
      const namespace = generateNamespace();
      const writeKey = await claimNamespace(apiBase, namespace, { fetchImpl, timeoutMs });
      const encKey = generateEncKey();
      const next = {
        version: 1,
        namespace,
        writeKey,
        encKey,
        apiBase,
        settingsUpdatedAt: 0,
        resetAt: 0,
        lastSyncedAt: null
      };
      if (!parseToken(buildToken(next))) throw new Error('Could not create secure sync credentials.');
      config = next;
      lastError = '';
      status = 'idle';
      saveConfig();
      notifyStatus();
      return { ok: true, token: buildToken(config) };
    }

    function adoptToken(token) {
      const parsed = parseToken(token);
      if (!parsed) throw new Error('This sync link is not valid.');
      if (config && config.namespace === parsed.namespace && config.writeKey === parsed.writeKey && config.encKey === parsed.encKey) {
        lastError = '';
        status = config.lastSyncedAt ? 'synced' : 'idle';
        notifyStatus();
        return { ok: true, token: buildToken(config) };
      }
      config = {
        version: 1,
        namespace: parsed.namespace,
        writeKey: parsed.writeKey,
        encKey: parsed.encKey,
        apiBase,
        settingsUpdatedAt: 0,
        resetAt: 0,
        lastSyncedAt: null
      };
      lastError = '';
      status = 'idle';
      saveConfig();
      notifyStatus();
      return { ok: true, token: buildToken(config) };
    }

    function disconnect() {
      config = null;
      lastError = '';
      status = 'off';
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      try { store.clear(); } catch (_error) {}
      notifyStatus();
      return { ok: true };
    }

    function noteSettingsChanged() {
      if (!config) return;
      config.settingsUpdatedAt = Math.max(toSafeTimestamp(clock()), toSafeTimestamp(config.settingsUpdatedAt) + 1);
      saveConfig();
    }

    function noteReset() {
      if (!config) return;
      const now = Math.max(
        toSafeTimestamp(clock()),
        toSafeTimestamp(config.settingsUpdatedAt) + 1,
        toSafeTimestamp(config.resetAt) + 1
      );
      config.resetAt = now;
      config.settingsUpdatedAt = now;
      saveConfig();
    }

    function requestSync(delay = 400) {
      if (!config) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        timer = null;
        syncNow();
      }, Math.max(0, Number(delay) || 0));
      if (timer && typeof timer.unref === 'function') timer.unref();
    }

    async function runSync(cfg) {
      status = 'syncing';
      lastError = '';
      notifyStatus();
      try {
        const envelope = await getRemoteEnvelope(cfg.apiBase, cfg, { fetchImpl, timeoutMs });
        if (config !== cfg) return { ok: false, reason: 'off' };
        let remote = null;
        if (envelope) {
          remote = await decryptState(cfg, envelope);
          if (!remote || !isObj(remote.state)) throw new Error('Synced data is incomplete.');
        }
        const local = Core.sanitizeState(meta, getState());
        const localInfo = {
          settingsUpdatedAt: toSafeTimestamp(cfg.settingsUpdatedAt),
          resetAt: toSafeTimestamp(cfg.resetAt)
        };
        const merged = remote
          ? mergeStates(meta, local, remote.state, localInfo, remote.meta || {})
          : { state: local, settingsUpdatedAt: localInfo.settingsUpdatedAt, resetAt: localInfo.resetAt };
        const localChanged = !sameState(local, merged.state);
        if (config !== cfg) return { ok: false, reason: 'off' };
        if (localChanged) applyState(merged.state);
        if (merged.settingsUpdatedAt !== cfg.settingsUpdatedAt) cfg.settingsUpdatedAt = merged.settingsUpdatedAt;
        if (merged.resetAt !== cfg.resetAt) cfg.resetAt = merged.resetAt;
        const remoteMeta = remote ? (remote.meta || {}) : {};
        const remoteMetaChanged = !remote
          || toSafeTimestamp(remoteMeta.settingsUpdatedAt) !== merged.settingsUpdatedAt
          || toSafeTimestamp(remoteMeta.resetAt) !== merged.resetAt;
        const remoteStateChanged = !remote || !sameState(merged.state, Core.sanitizeState(meta, remote.state));
        const shouldPush = remoteStateChanged || remoteMetaChanged;
        if (shouldPush) {
          const outbound = await encryptState(cfg, merged.state, {
            settingsUpdatedAt: merged.settingsUpdatedAt,
            resetAt: merged.resetAt,
            savedAt: toSafeTimestamp(clock())
          });
          if (config !== cfg) return { ok: false, reason: 'off' };
          await putRemoteEnvelope(cfg.apiBase, cfg, outbound, { fetchImpl, timeoutMs });
        }
        cfg.lastSyncedAt = toSafeTimestamp(clock());
        saveConfig();
        status = 'synced';
        lastError = '';
        notifyStatus();
        return { ok: true, changed: localChanged, pushed: shouldPush };
      } catch (error) {
        if (config !== cfg) return { ok: false, reason: 'off' };
        const offline = Boolean(error && error.offline);
        const message = error && error.message ? String(error.message) : 'unknown error';
        status = offline ? 'offline' : 'error';
        lastError = message.slice(0, 140);
        notifyStatus();
        return { ok: false, offline, error: lastError };
      }
    }

    function syncNow() {
      const cfg = config;
      if (!cfg) return Promise.resolve({ ok: false, reason: 'off' });
      if (activePromise) {
        again = true;
        return activePromise;
      }
      again = false;
      activePromise = runSync(cfg).finally(() => {
        activePromise = null;
        if (again && config === cfg) {
          again = false;
          requestSync(300);
        }
      });
      return activePromise;
    }

    return {
      isConfigured: () => Boolean(config),
      getToken: () => (config ? buildToken(config) : ''),
      getSyncLink: (baseUrl) => (config ? buildSyncLink(baseUrl, buildToken(config)) : ''),
      getConfig: () => (config ? JSON.parse(JSON.stringify(config)) : null),
      getUi,
      enable,
      adoptToken,
      disconnect,
      noteSettingsChanged,
      noteReset,
      requestSync,
      syncNow
    };
  }

  return {
    CONFIG_KEY,
    DEFAULT_API_BASE,
    buildToken,
    parseToken,
    buildSyncLink,
    generateNamespace,
    generateEncKey,
    stateSignature,
    sameState,
    mergeStates,
    encryptState,
    decryptState,
    claimNamespace,
    createManager: createSyncManager,
    createSyncManager
  };
});
