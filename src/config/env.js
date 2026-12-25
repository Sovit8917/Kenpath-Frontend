const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

if (!apiBaseUrl) {
  throw new Error('VITE_API_BASE_URL is not set. Copy .env.example to .env and restart.');
}

export const env = Object.freeze({
  apiBaseUrl: apiBaseUrl.replace(/\/+$/, ''),
});
