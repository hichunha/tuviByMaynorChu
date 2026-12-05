(function () {
  const APP_KEY_PREFIXES = ['hhc_', 'mc_'];
  const API_PATH = '/api/shared-storage';
  const state = {
    enabled: false,
    connected: false,
    active: false,
    revision: 0,
    ready: Promise.resolve(false)
  };
  let endpoint = '';
  let applyingRemote = false;
  let polling = false;
  let seedInFlight = false;
  let flushTimer = null;
  let pendingChanges = {};

  if (location.protocol === 'file:') {
    endpoint = 'http://127.0.0.1:3000' + API_PATH;
  } else if ((location.hostname === 'localhost' || location.hostname === '127.0.0.1') && location.port === '3000') {
    endpoint = API_PATH;
  }
  state.enabled = Boolean(endpoint);
  window.MC_SHARED_STORAGE = state;
  if (!endpoint) return;

  const storagePrototype = Storage.prototype;
  const nativeGetItem = storagePrototype.getItem;
  const nativeSetItem = storagePrototype.setItem;
  const nativeRemoveItem = storagePrototype.removeItem;
  const nativeClear = storagePrototype.clear;

  function isAppKey(key) {
    return APP_KEY_PREFIXES.some(prefix => key.indexOf(prefix) === 0);
  }

  function getAppStorageSnapshot() {
    const snapshot = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && isAppKey(key)) snapshot[key] = nativeGetItem.call(localStorage, key);
    }
    return snapshot;
  }

  function requestJSON(url, options) {
    return fetch(url, Object.assign({ cache: 'no-store', credentials: 'omit' }, options || {})).then(async response => {
      let payload = {};
      try {
        payload = await response.json();
      } catch (error) {
        if (response.ok) throw new Error('Shared storage returned invalid JSON.');
      }
      if (!response.ok) throw new Error(payload.error || `Shared storage request failed (${response.status}).`);
      return payload;
    });
  }

  function applySharedSnapshot(data) {
    const changedKeys = [];
    applyingRemote = true;
    try {
      const remoteKeys = new Set(Object.keys(data || {}));
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const key = localStorage.key(i);
        if (key && isAppKey(key) && !remoteKeys.has(key) && !Object.prototype.hasOwnProperty.call(pendingChanges, key)) {
          nativeRemoveItem.call(localStorage, key);
          changedKeys.push(key);
        }
      }
      Object.entries(data || {}).forEach(([key, value]) => {
        if (!isAppKey(key) || typeof value !== 'string' || Object.prototype.hasOwnProperty.call(pendingChanges, key)) return;
        if (nativeGetItem.call(localStorage, key) !== value) {
          nativeSetItem.call(localStorage, key, value);
          changedKeys.push(key);
        }
      });
    } finally {
      applyingRemote = false;
    }
    if (changedKeys.length) {
      window.dispatchEvent(new CustomEvent('mc-shared-storage-change', { detail: { keys: changedKeys } }));
    }
  }

  function acceptServerState(result) {
    if (!result || !result.initialized) return false;
    if (state.active && Number.isSafeInteger(result.revision) && result.revision < state.revision) return false;
    state.active = true;
    state.revision = Number.isSafeInteger(result.revision) ? result.revision : state.revision;
    if (result.data) applySharedSnapshot(result.data);
    return true;
  }

  function installStorageHooks() {
    storagePrototype.setItem = function (key, value) {
      const normalizedKey = String(key);
      const normalizedValue = String(value);
      const oldValue = nativeGetItem.call(this, normalizedKey);
      nativeSetItem.call(this, normalizedKey, normalizedValue);
      if (this === localStorage && !applyingRemote && isAppKey(normalizedKey) && oldValue !== normalizedValue) {
        queueChange(normalizedKey, normalizedValue);
      }
    };
    storagePrototype.removeItem = function (key) {
      const normalizedKey = String(key);
      const oldValue = nativeGetItem.call(this, normalizedKey);
      nativeRemoveItem.call(this, normalizedKey);
      if (this === localStorage && !applyingRemote && isAppKey(normalizedKey) && oldValue !== null) {
        queueChange(normalizedKey, null);
      }
    };
    storagePrototype.clear = function () {
      const keys = [];
      if (this === localStorage) {
        for (let i = 0; i < this.length; i++) {
          const key = this.key(i);
          if (key && isAppKey(key)) keys.push(key);
        }
      }
      nativeClear.call(this);
      if (this === localStorage && !applyingRemote) keys.forEach(key => queueChange(key, null));
    };
  }

  function queueChange(key, value) {
    if (!state.active) return;
    pendingChanges[key] = value;
    clearTimeout(flushTimer);
    flushTimer = setTimeout(flushChanges, 120);
  }

  async function flushChanges() {
    if (!state.active || !Object.keys(pendingChanges).length) return;
    const changes = pendingChanges;
    pendingChanges = {};
    try {
      const result = await requestJSON(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'changes', changes })
      });
      if (Number.isSafeInteger(result.revision)) state.revision = Math.max(state.revision, result.revision);
    } catch (error) {
      pendingChanges = Object.assign(changes, pendingChanges);
      console.warn('Mystic Cat shared storage could not save changes:', error);
      clearTimeout(flushTimer);
      flushTimer = setTimeout(flushChanges, 2000);
    }
  }

  async function pollSharedStorage() {
    if (polling) return;
    polling = true;
    try {
      const result = await requestJSON(`${endpoint}?since=${state.revision}`);
      state.connected = true;
      if (result.initialized && (result.revision !== state.revision || !state.active)) acceptServerState(result);
    } catch (error) {
      state.connected = false;
      if (state.active) console.warn('Mystic Cat shared storage could not refresh:', error);
    } finally {
      polling = false;
    }
  }

  async function seedFromThisPage() {
    if (state.active || !state.connected || seedInFlight) return;
    seedInFlight = true;
    try {
      const result = await requestJSON(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'seed', data: getAppStorageSnapshot() })
      });
      if (acceptServerState(result)) {
        window.dispatchEvent(new CustomEvent('mc-shared-storage-connected'));
      }
    } catch (error) {
      console.warn('Mystic Cat shared storage could not initialize:', error);
    } finally {
      seedInFlight = false;
    }
  }

  function scheduleSeedAfterInteraction() {
    if (!state.active && state.connected) setTimeout(seedFromThisPage, 0);
  }

  installStorageHooks();
  ['click', 'input', 'change'].forEach(eventName => {
    document.addEventListener(eventName, scheduleSeedAfterInteraction, { capture: true, once: true });
  });

  state.ready = (async () => {
    try {
      let result = await requestJSON(`${endpoint}?since=-1`);
      state.connected = true;
      if (!result.initialized) {
        const localSnapshot = getAppStorageSnapshot();
        if (Object.keys(localSnapshot).length) {
          result = await requestJSON(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'seed', data: localSnapshot })
          });
        }
      }
      acceptServerState(result);
      setInterval(pollSharedStorage, 1500);
      return state.active;
    } catch (error) {
      state.connected = false;
      console.warn('Mystic Cat could not initialize shared storage:', error);
      return false;
    }
  })();
})();
