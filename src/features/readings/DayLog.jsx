import { MAX_READINGS_PER_DAY, slotsForDay } from '@/features/readings/model';
import { MESSAGES } from '@/features/readings/validation';
import { formatDate } from '@/utils/formatDate';

/** The four slots of one day, in order, with the actions available for each. */
export default function DayLog({ date, readings, onAdd, onEdit, onDelete }) {
  const slots = slotsForDay(readings, date);
  const recorded = slots.filter((slot) => slot.reading).length;

  return (
    <section className="panel" aria-labelledby="day-title">
      <div className="panel__head">
        <h2 id="day-title">{formatDate(date)}</h2>
        <p>
          {recorded} of {MAX_READINGS_PER_DAY} recorded
        </p>
      </div>
      <ol className="day-log">
        {slots.map(({ value: slot, label, reading }) => (
          <li key={slot}>
            <span className="day-log__slot">{label}</span>
            {reading ? (
              <>
                <span className="day-log__value">
                  <strong>{reading.value}</strong> <small>mg/dl</small>
                </span>
                <span className="day-log__actions">
                  <button
                    type="button"
                    className="button button--quiet"
                    onClick={() => onEdit(reading)}
                  >
                    Edit<span className="visually-hidden"> {label} reading</span>
                  </button>
                  <button
                    type="button"
                    className="button button--quiet"
                    onClick={() => onDelete(reading)}
                  >
                    Delete<span className="visually-hidden"> {label} reading</span>
                  </button>
                </span>
              </>
            ) : (
              <>
                <span className="day-log__value day-log__value--empty">Not recorded</span>
                <span className="day-log__actions">
                  <button type="button" className="button" onClick={() => onAdd(slot)}>
                    Add<span className="visually-hidden"> {label} reading</span>
                  </button>
                </span>
              </>
            )}
          </li>
        ))}
      </ol>
      {recorded === MAX_READINGS_PER_DAY && <p className="day-log__limit">{MESSAGES.DAY_FULL}</p>}
    </section>
  );
}
