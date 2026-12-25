import PageHeader from '@/components/ui/PageHeader';
import { loadDashboard } from '@/features/dashboard/loadDashboard';
import MonthSummary from '@/features/dashboard/MonthSummary';
import RecentReadings from '@/features/dashboard/RecentReadings';
import TodayReadings from '@/features/dashboard/TodayReadings';
import { useAsync } from '@/hooks/useAsync';

export default function DashboardPage() {
  const { data, error, loading, reload } = useAsync(loadDashboard);

  let content;
  if (error) {
    content = (
      <div className="panel" role="alert">
        <p>{error.message}</p>
        <button type="button" className="button" onClick={reload}>
          Try again
        </button>
      </div>
    );
  } else if (loading) {
    content = (
      <p className="status-page" role="status">
        Loading your readings…
      </p>
    );
  } else {
    content = (
      <>
        <TodayReadings readings={data.month.readings} today={data.month.to} />
        <MonthSummary report={data.month} />
        <RecentReadings readings={data.readings} />
      </>
    );
  }

  return (
    <>
      <PageHeader title="Dashboard" description="Today’s readings and your month so far." />
      {content}
    </>
  );
}
