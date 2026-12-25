/** Highest, lowest, average and total, as calculated by the reports API. */
export default function SummaryStats({ summary }) {
  const stats = [
    { label: 'Highest', value: summary.highest, unit: 'mg/dl' },
    { label: 'Lowest', value: summary.lowest, unit: 'mg/dl' },
    // The API rounds to one decimal; toFixed keeps a trailing ".0" visible.
    { label: 'Average', value: summary.average?.toFixed(1), unit: 'mg/dl' },
    { label: 'Total readings', value: summary.count },
  ];

  return (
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
  );
}
