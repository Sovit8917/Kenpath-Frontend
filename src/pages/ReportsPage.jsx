import { Link, useSearchParams } from 'react-router';
import PageHeader from '@/components/ui/PageHeader';
import DateNavigator from '@/features/readings/DateNavigator';
import { findPeriod, REPORT_PERIODS } from '@/features/reports/periods';
import ReportView from '@/features/reports/ReportView';
import { useReport } from '@/features/reports/useReport';
import { isCalendarDate } from '@/utils/calendar';

// The view lives in the URL, so it survives a refresh and works with Back/Forward.
const toQuery = (periodId, date) => ({ period: periodId, ...(date && { date }) });

export default function ReportsPage() {
  const [params, setParams] = useSearchParams();
  const period = findPeriod(params.get('period'));
  const requested = params.get('date');
  const selected = isCalendarDate(requested) ? requested : null;
  const { data, error, loading, reload } = useReport(period.id, selected);

  const today = data?.today;
  const date = today && (selected && selected <= today ? selected : today);
  // While a refresh of the same report is in flight, keep showing what we have.
  const ready = data && data.periodId === period.id && data.selected === selected;

  const selectDate = (next) => setParams(toQuery(period.id, next === today ? null : next));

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
  } else if (!ready) {
    content = (
      <p className="status-page" role="status">
        Loading report…
      </p>
    );
  } else {
    content = <ReportView period={period} report={data.report} />;
  }

  return (
    <>
      <PageHeader
        title="Reports"
        description="Daily, month-to-date and previous-month summaries."
      />
      <nav className="tabs" aria-label="Report period">
        {REPORT_PERIODS.map(({ id, label }) => (
          <Link
            key={id}
            to={{ search: `?${new URLSearchParams(toQuery(id, selected))}` }}
            aria-current={id === period.id ? 'page' : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
      {today && <DateNavigator date={date} today={today} onSelect={selectDate} />}
      <div aria-busy={loading}>{content}</div>
    </>
  );
}
