import { beforeEach, describe, expect, it, vi } from 'vitest';
import { apiClient, setSessionExpiredHandler } from '@/api/client';
import { tokenStorage } from '@/utils/tokenStorage';

// Replaces the network layer so the interceptors can be exercised in isolation.
const respondWith = (status, data) => async (config) => {
  if (status < 400) return { status, data, config, headers: {} };
  throw Object.assign(new Error('Request failed'), { config, response: { status, data } });
};

describe('apiClient', () => {
  const onExpired = vi.fn();

  beforeEach(() => {
    tokenStorage.clear();
    onExpired.mockReset();
    setSessionExpiredHandler(onExpired);
  });

  it('attaches the stored token', async () => {
    tokenStorage.set('abc');
    const res = await apiClient.get('/x', { adapter: respondWith(200, {}) });
    expect(res.config.headers.Authorization).toBe('Bearer abc');
  });

  it('keeps the backend error message and status', async () => {
    const adapter = respondWith(400, { error: { message: 'Date cannot be in the future.' } });
    await expect(apiClient.get('/x', { adapter })).rejects.toMatchObject({
      message: 'Date cannot be in the future.',
      status: 400,
    });
  });

  it('reports an unreachable server', async () => {
    const adapter = async () => {
      throw new Error('Network Error');
    };
    await expect(apiClient.get('/x', { adapter })).rejects.toMatchObject({ status: 0 });
  });

  it('ends the session when the current token is rejected', async () => {
    tokenStorage.set('expired');
    await expect(apiClient.get('/x', { adapter: respondWith(401, {}) })).rejects.toThrow();
    expect(tokenStorage.get()).toBeNull();
    expect(onExpired).toHaveBeenCalledOnce();
  });

  it('does not end a session on a failed login', async () => {
    await expect(apiClient.post('/x', {}, { adapter: respondWith(401, {}) })).rejects.toThrow();
    expect(onExpired).not.toHaveBeenCalled();
  });
});
