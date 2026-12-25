import { useCallback, useEffect, useMemo, useState } from 'react';
import { authApi } from '@/api/auth.api';
import { setSessionExpiredHandler } from '@/api/client';
import { AuthContext } from '@/features/auth/AuthContext';
import { TOKEN_KEY, tokenStorage } from '@/utils/tokenStorage';

const signedOut = (reason) => ({ status: 'anonymous', user: null, reason });
const restoring = () => ({ status: 'loading', user: null });

export default function AuthProvider({ children }) {
  // A stored token is only trusted after the server confirms it.
  const [session, setSession] = useState(() => (tokenStorage.get() ? restoring() : signedOut()));

  useEffect(() => {
    setSessionExpiredHandler(() => setSession(signedOut('expired')));

    // Keeps tabs in step, so one tab never shows another account's data.
    const onStorage = (event) => {
      if (event.key !== TOKEN_KEY && event.key !== null) return;
      if (event.newValue) {
        tokenStorage.set(event.newValue);
        setSession(restoring());
      } else {
        tokenStorage.clear();
        setSession(signedOut('logout'));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('storage', onStorage);
      setSessionExpiredHandler(() => {});
    };
  }, []);

  useEffect(() => {
    if (session.status !== 'loading') return undefined;
    const controller = new AbortController();
    authApi
      .me({ signal: controller.signal })
      .then((user) => {
        if (!controller.signal.aborted) setSession({ status: 'authenticated', user });
      })
      .catch((error) => {
        // A 401 is handled by the API client. Anything else keeps the token for a retry.
        if (!controller.signal.aborted && error.status !== 401) {
          setSession({ status: 'error', user: null, error: error.message });
        }
      });
    return () => controller.abort();
  }, [session]);

  const start = useCallback(({ token, user }) => {
    tokenStorage.set(token);
    setSession({ status: 'authenticated', user });
  }, []);

  const value = useMemo(
    () => ({
      ...session,
      login: async (values) => start(await authApi.login(values)),
      register: async (values) => start(await authApi.register(values)),
      logout: () => {
        tokenStorage.clear();
        setSession(signedOut('logout'));
      },
      retry: () => setSession(restoring()),
    }),
    [session, start],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
