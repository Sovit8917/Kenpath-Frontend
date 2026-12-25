import { reportsApi } from '@/api/reports.api';

export const REPORT_PERIODS = Object.freeze([
  { id: 'daily', label: 'Daily', title: 'Daily report', fetch: reportsApi.daily },
  {
    id: 'month-to-date',
    label: 'Month to date',
    title: 'Month-to-date report',
    fetch: reportsApi.monthToDate,
  },
  {
    id: 'previous-month',
    label: 'Previous month',
    title: 'Previous-month report',
    fetch: reportsApi.previousMonth,
  },
]);

/** Unknown or missing ids (for example, a hand-edited URL) fall back to the daily report. */
export const findPeriod = (id) =>
  REPORT_PERIODS.find((period) => period.id === id) ?? REPORT_PERIODS[0];
