import { useCallback, useEffect, useState } from 'react';

/** Runs an abortable request. `load` must be stable (module-level or memoised). */
export function useAsync(load) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({ attempt: -1 });

  useEffect(() => {
    const controller = new AbortController();
    load({ signal: controller.signal })
      .then((data) => {
        if (!controller.signal.aborted) setResult({ load, attempt, data });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setResult({ load, attempt, error });
      });
    return () => controller.abort();
  }, [load, attempt]);

  const reload = useCallback(() => setAttempt((current) => current + 1), []);
  // A result is current only if it answers this request, not an earlier one.
  const loading = result.load !== load || result.attempt !== attempt;
  return { data: result.data, error: loading ? undefined : result.error, loading, reload };
}
