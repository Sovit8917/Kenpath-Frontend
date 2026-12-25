import { useCallback, useEffect } from 'react';
import { reportsApi } from '@/api/reports.api';
import { findPeriod } from '@/features/reports/periods';
import { useAsync } from '@/hooks/useAsync';

/**
 * Loads one report together with the server's idea of "today".
 * `selected` is null when the user has not picked a date.
 */
export function useReport(periodId, selected) {
  const load = useCallback(
    async (options) => {
      // The daily report without a date describes today (report.to).
      const current = await reportsApi.daily(undefined, options);
      const today = current.to;
      // A future date typed into the address bar falls back to today.
      const date = selected && selected <= today ? selected : today;
      const isCurrent = periodId === 'daily' && date === today;
      const report = isCurrent ? current : await findPeriod(periodId).fetch(date, options);
      return { periodId, selected, today, date, report };
    },
    [periodId, selected],
  );
  const state = useAsync(load);
  const { reload } = state;

  // Picks up readings changed elsewhere, such as in another tab.
  useEffect(() => {
    window.addEventListener('focus', reload);
    return () => window.removeEventListener('focus', reload);
  }, [reload]);

  return state;
}
