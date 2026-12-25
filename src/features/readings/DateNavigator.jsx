import { useId, useState } from 'react';
import { MESSAGES } from '@/features/readings/validation';
import { addDays, isCalendarDate } from '@/utils/calendar';

export default function DateNavigator({ date, today, onSelect }) {
  const id = useId();
  // A local draft lets the user type a date without the field resetting mid-entry.
  const [draft, setDraft] = useState(date);
  const [shown, setShown] = useState(date);
  const [error, setError] = useState('');

  if (shown !== date) {
    setShown(date);
    setDraft(date);
    setError('');
  }

  const handleChange = ({ target }) => {
    setDraft(target.value);
    setError('');
    if (!isCalendarDate(target.value)) return;
    if (target.value > today) setError(MESSAGES.DATE_FUTURE);
    else onSelect(target.value);
  };

  return (
    <div className="date-nav">
      <div className="field">
        <label htmlFor={id}>Date</label>
        <input
          id={id}
          type="date"
          max={today}
          value={draft}
          onChange={handleChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-note` : undefined}
        />
      </div>
      <div className="date-nav__steps">
        <button
          type="button"
          className="button button--quiet"
          onClick={() => onSelect(addDays(date, -1))}
        >
          Previous day
        </button>
        <button
          type="button"
          className="button button--quiet"
          onClick={() => onSelect(addDays(date, 1))}
          disabled={date >= today}
        >
          Next day
        </button>
        <button
          type="button"
          className="button button--quiet"
          onClick={() => onSelect(today)}
          disabled={date === today}
        >
          Today
        </button>
      </div>
      {error && (
        <p id={`${id}-note`} className="field__error date-nav__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
