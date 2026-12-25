import axios from 'axios';
import { toApiError } from '@/api/ApiError';
import { env } from '@/config/env';
import { tokenStorage } from '@/utils/tokenStorage';

export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 15000,
});

let onSessionExpired = () => {};

/** Lets the auth layer react when the backend rejects the stored token. */
export function setSessionExpiredHandler(handler) {
  onSessionExpired = handler;
}

apiClient.interceptors.request.use((config) => {
  const token = tokenStorage.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Cancellations are not failures; callers detect them with axios.isCancel.
    if (axios.isCancel(error)) return Promise.reject(error);

    // Only a rejection of the *current* token ends the session. A wrong password on
    // login, or a late reply for an older token, must not log the user out.
    const token = tokenStorage.get();
    const sent = error.config?.headers?.Authorization;
    if (error.response?.status === 401 && token && sent === `Bearer ${token}`) {
      tokenStorage.clear();
      onSessionExpired();
    }
    return Promise.reject(toApiError(error));
  },
);
