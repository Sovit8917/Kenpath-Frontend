import { useCallback, useEffect } from 'react';
import { readingsApi } from '@/api/readings.api';
import { reportsApi } from '@/api/reports.api';
import { useAsync } from '@/hooks/useAsync';

/**
 * Loads one day's readings together with the server's idea of "today".
 * `selected` is null when the user has not picked a date.
 */
export function useReadingsDay(selected) {
  const load = useCallback(
    async (options) => {
      // The daily report without a date describes today (report.to).
      const [current, chosen] = await Promise.all([
        reportsApi.daily(undefined, options),
        selected ? readingsApi.listByDate(selected, options) : null,
      ]);
      const today = current.to;
      // A future date typed into the address bar falls back to today.
      const date = selected && selected <= today ? selected : today;
      return { selected, today, date, readings: date === selected ? chosen : current.readings };
    },
    [selected],
  );
  const state = useAsync(load);
  const { reload } = state;

  // Picks up changes made elsewhere, including the day rolling over at midnight.
  useEffect(() => {
    window.addEventListener('focus', reload);
    return () => window.removeEventListener('focus', reload);
  }, [reload]);

  return state;
}
