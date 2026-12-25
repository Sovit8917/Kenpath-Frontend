export const TOKEN_KEY = 'sweety.token';

// Storage can throw (private mode, blocked site data); the app must not crash because of it.
let memoryToken = null;

export const tokenStorage = {
  get() {
    try {
      return window.localStorage.getItem(TOKEN_KEY) ?? memoryToken;
    } catch {
      return memoryToken;
    }
  },
  set(token) {
    memoryToken = token;
    try {
      window.localStorage.setItem(TOKEN_KEY, token);
    } catch {
      // The session then lasts until the tab is closed or reloaded.
    }
  },
  clear() {
    memoryToken = null;
    try {
      window.localStorage.removeItem(TOKEN_KEY);
    } catch {
      // Nothing was persisted.
    }
  },
};
