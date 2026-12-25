import { formatDate } from '@/utils/formatDate';

export default function MonthSummary({ report }) {
  const { from, to, summary, message } = report;
  const stats = [
    { label: 'Highest', value: summary.highest, unit: 'mg/dl' },
    { label: 'Lowest', value: summary.lowest, unit: 'mg/dl' },
    { label: 'Average', value: summary.average?.toFixed(1), unit: 'mg/dl' },
    { label: 'Total readings', value: summary.count },
  ];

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
        <dl className="stats">
          {stats.map(({ label, value, unit }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                {value} {unit && <small>{unit}</small>}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
