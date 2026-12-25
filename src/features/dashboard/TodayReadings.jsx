import { slotsForDay } from '@/features/dashboard/model';
import { formatDate } from '@/utils/formatDate';

export default function TodayReadings({ readings, today }) {
  const slots = slotsForDay(readings, today);
  const recorded = slots.filter((slot) => slot.reading).length;

  return (
    <section className="panel" aria-labelledby="today-title">
      <div className="panel__head">
        <h2 id="today-title">Today, {formatDate(today)}</h2>
        <p>{recorded} of 4 recorded</p>
      </div>
      <ol className="day-track">
        {slots.map(({ value, label, reading }) => (
          <li key={value} className={reading ? 'day-track__slot is-recorded' : 'day-track__slot'}>
            <span>{label}</span>
            {reading ? (
              <strong>
                {reading.value} <small>mg/dl</small>
              </strong>
            ) : (
              <em>Not recorded</em>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
