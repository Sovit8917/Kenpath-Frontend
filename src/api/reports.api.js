import { apiClient } from '@/api/client';

const getReport = (path, date, { signal } = {}) =>
  apiClient.get(`/reports/${path}`, { params: { date }, signal }).then((res) => res.data);

export const reportsApi = {
  daily: (date, options) => getReport('daily', date, options),
  monthToDate: (date, options) => getReport('month-to-date', date, options),
  previousMonth: (date, options) => getReport('previous-month', date, options),
};
