import { useId, useState } from 'react';

export default function TextField({ label, type = 'text', error, hint, ...inputProps }) {
  const id = useId();
  const [revealed, setRevealed] = useState(false);
  const isPassword = type === 'password';
  const note = error || hint;

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="field__control">
        <input
          {...inputProps}
          id={id}
          type={isPassword && revealed ? 'text' : type}
          aria-invalid={Boolean(error)}
          aria-describedby={note ? `${id}-note` : undefined}
        />
        {isPassword && (
          <button
            type="button"
            className="field__toggle"
            aria-pressed={revealed}
            onClick={() => setRevealed((current) => !current)}
          >
            Show<span className="visually-hidden"> password</span>
          </button>
        )}
      </div>
      {note && (
        <p id={`${id}-note`} className={error ? 'field__error' : 'field__hint'}>
          {note}
        </p>
      )}
    </div>
  );
}
