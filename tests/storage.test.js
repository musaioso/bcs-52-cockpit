'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const BCSStorage = require('../src/storage.js');

function throwingBackend() {
  return {
    getItem() { throw new Error('get blocked'); },
    setItem() { throw new Error('set blocked'); },
    removeItem() { throw new Error('remove blocked'); }
  };
}

test('memory store round-trips, backs up corrupt text and clears', () => {
  const store = BCSStorage.createStore(BCSStorage.memoryBackend());
  assert.equal(BCSStorage.KEY, 'bcs52-cockpit-v1');
  assert.equal(store.persistent, true);
  assert.equal(store.load(), null);
  assert.equal(store.save('{"version":1}'), true);
  assert.equal(store.load(), '{"version":1}');
  assert.equal(store.backupCorrupt('{bad json'), true);
  assert.equal(store.load(), '{"version":1}');
  assert.equal(store.clear(), true);
  assert.equal(store.load(), null);
});

test('backupCorrupt writes to the .corrupt key beside the main key', () => {
  const backend = BCSStorage.memoryBackend();
  const store = BCSStorage.createStore(backend, 'custom-key');
  assert.equal(store.backupCorrupt('not json'), true);
  assert.equal(backend.getItem('custom-key.corrupt'), 'not json');
  assert.equal(store.load(), null);
});

test('null backend is a usable session-only memory store', () => {
  const store = BCSStorage.createStore(null);
  assert.equal(store.persistent, false);
  assert.equal(store.save('hello'), true);
  assert.equal(store.load(), 'hello');
  assert.equal(store.backupCorrupt('bad'), true);
  assert.equal(store.clear(), true);
  assert.equal(store.load(), null);
});

test('throwing backend never throws, is non-persistent and reports failed writes', () => {
  const store = BCSStorage.createStore(throwingBackend());
  assert.equal(store.persistent, false);
  assert.doesNotThrow(() => {
    assert.equal(store.load(), null);
    assert.equal(store.save('hello'), false);
    assert.equal(store.backupCorrupt('bad'), false);
    assert.equal(store.clear(), false);
  });
});

test('a write failure after a successful probe is reported without throwing', () => {
  let full = false;
  const backend = BCSStorage.memoryBackend();
  const guarded = {
    getItem: (key) => backend.getItem(key),
    removeItem: (key) => backend.removeItem(key),
    setItem: (key, value) => {
      if (full && !key.endsWith('.probe')) throw new Error('quota exceeded');
      backend.setItem(key, value);
    }
  };
  const store = BCSStorage.createStore(guarded);
  assert.equal(store.persistent, true);
  full = true;
  assert.equal(store.save('big'), false);
  assert.doesNotThrow(() => store.load());
});
