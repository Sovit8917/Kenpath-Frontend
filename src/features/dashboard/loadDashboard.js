import { readingsApi } from '@/api/readings.api';
import { reportsApi } from '@/api/reports.api';

export async function loadDashboard(options) {
  // No date is sent, so the server decides what "today" is (report.to).
  const [month, readings] = await Promise.all([
    reportsApi.monthToDate(undefined, options),
    readingsApi.listByDate(undefined, options),
  ]);
  return { month, readings };
}
