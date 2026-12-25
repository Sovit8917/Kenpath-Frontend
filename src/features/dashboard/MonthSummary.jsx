import SummaryStats from '@/features/reports/SummaryStats';
import { formatDate } from '@/utils/formatDate';

export default function MonthSummary({ report }) {
  const { from, to, summary, message } = report;
  return (
    <section className="panel" aria-labelledby="month-title">
      <div className="panel__head">
        <h2 id="month-title">Month to date</h2>
        <p>
          {formatDate(from)} to {formatDate(to)}
        </p>
      </div>
      {summary.count === 0 ? (
        <p className="empty">{message}</p>
      ) : (
        <SummaryStats summary={summary} />
      )}
    </section>
  );
}
