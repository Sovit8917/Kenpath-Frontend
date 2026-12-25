import DailyDetails from '@/features/reports/DailyDetails';
import PeriodDetails from '@/features/reports/PeriodDetails';
import SummaryStats from '@/features/reports/SummaryStats';
import { formatDate } from '@/utils/formatDate';

export default function ReportView({ period, report }) {
  const { from, to, summary, readings, message } = report;
  const isDaily = period.id === 'daily';

  return (
    <>
      <section className="panel" aria-labelledby="report-title">
        <div className="panel__head">
          <h2 id="report-title">{period.title}</h2>
          <p>{isDaily ? formatDate(to) : `${formatDate(from)} to ${formatDate(to)}`}</p>
        </div>
        {summary.count === 0 ? (
          <p className="empty">{message}</p>
        ) : (
          <SummaryStats summary={summary} />
        )}
      </section>
      {summary.count > 0 && (
        <section className="panel" aria-labelledby="details-title">
          <div className="panel__head">
            <h2 id="details-title">{isDaily ? 'Readings' : 'Daily readings'}</h2>
            {!isDaily && <p>Values in mg/dl</p>}
          </div>
          {isDaily ? (
            <DailyDetails date={to} readings={readings} />
          ) : (
            <PeriodDetails readings={readings} />
          )}
        </section>
      )}
    </>
  );
}
