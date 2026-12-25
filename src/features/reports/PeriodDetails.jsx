import { TIME_SLOTS } from '@/constants/slots';
import { groupByDay } from '@/features/reports/model';
import { formatDate } from '@/utils/formatDate';

/** A date-by-slot grid, so patterns across a month can be read down a column. */
export default function PeriodDetails({ readings }) {
  return (
    // Focusable so keyboard users can scroll the grid on narrow screens.
    <div className="table-scroll" role="region" aria-label="Readings by date" tabIndex={0}>
      <table className="table table--grid">
        <caption className="visually-hidden">Readings in mg/dl by date and time slot</caption>
        <thead>
          <tr>
            <th scope="col">Date</th>
            {TIME_SLOTS.map((slot) => (
              <th key={slot.value} scope="col">
                {slot.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {groupByDay(readings).map(({ date, slots }) => (
            <tr key={date}>
              <th scope="row">{formatDate(date)}</th>
              {slots.map(({ value, reading }) => (
                <td key={value}>
                  {reading ? (
                    reading.value
                  ) : (
                    <>
                      <span className="muted" aria-hidden="true">
                        –
                      </span>
                      <span className="visually-hidden">Not recorded</span>
                    </>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
