(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BCSStorage = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const KEY = 'bcs52-cockpit-v1';

  function memoryBackend() {
    const map = new Map();
    return {
      getItem(key) {
        return map.has(key) ? map.get(key) : null;
      },
      setItem(key, value) {
        map.set(key, String(value));
      },
      removeItem(key) {
        map.delete(key);
      }
    };
  }

  function createStore(backend, key = KEY) {
    let persistent = false;
    let active = null;

    if (backend) {
      try {
        const probe = `${key}.probe`;
        backend.setItem(probe, '1');
        persistent = backend.getItem(probe) === '1';
        try {
          backend.removeItem(probe);
        } catch (_error) {
          // The probe value is harmless; storage is still usable if get/set worked.
        }
        if (persistent) active = backend;
      } catch (_error) {
        persistent = false;
        active = null;
      }
    } else {
      active = memoryBackend();
    }

    return {
      persistent,
      load() {
        if (!active) return null;
        try {
          const value = active.getItem(key);
          return typeof value === 'string' ? value : null;
        } catch (_error) {
          return null;
        }
      },
      save(text) {
        if (!active) return false;
        try {
          active.setItem(key, String(text));
          return true;
        } catch (_error) {
          return false;
        }
      },
      clear() {
        if (!active) return false;
        try {
          active.removeItem(key);
          return true;
        } catch (_error) {
          return false;
        }
      },
      backupCorrupt(text) {
        if (!active) return false;
        try {
          active.setItem(`${key}.corrupt`, String(text));
          return true;
        } catch (_error) {
          return false;
        }
      }
    };
  }

  return { KEY, createStore, memoryBackend };
});
