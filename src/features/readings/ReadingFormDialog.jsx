import { useState } from 'react';
import { readingsApi } from '@/api/readings.api';
import Dialog from '@/components/ui/Dialog';
import SelectField from '@/components/ui/SelectField';
import TextField from '@/components/ui/TextField';
import { TIME_SLOTS } from '@/constants/slots';
import { validateReading } from '@/features/readings/validation';

/** Adds a reading, or edits one when `reading.id` is present. */
export default function ReadingFormDialog({ reading, today, onSaved, onStale, onClose }) {
  const editing = Boolean(reading.id);
  const [values, setValues] = useState({
    date: reading.date,
    slot: reading.slot,
    value: String(reading.value ?? ''),
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [pending, setPending] = useState(false);

  const handleChange = ({ target }) => {
    setValues((current) => ({ ...current, [target.name]: target.value }));
    setErrors((current) => ({ ...current, [target.name]: '' }));
    setFormError('');
  };

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending) return;
    const found = validateReading(values, today);
    setErrors(found);
    setFormError('');
    const [firstInvalid] = Object.keys(found);
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid].focus();
      return;
    }

    setPending(true);
    const input = { ...values, value: Number(values.value) };
    try {
      const saved = editing
        ? await readingsApi.update(reading.id, input)
        : await readingsApi.create(input);
      onSaved(saved, editing ? 'Reading updated.' : 'Reading added.');
    } catch (error) {
      setFormError(error.message);
      setPending(false);
      // A conflict or missing record means the list behind the dialog is out of date.
      if (error.status === 404 || error.status === 409) onStale();
    }
  }

  return (
    <Dialog title={editing ? 'Edit reading' : 'Add reading'} onClose={onClose} busy={pending}>
      <form className="form" onSubmit={handleSubmit} noValidate>
        {formError && (
          <p className="alert" role="alert">
            {formError}
          </p>
        )}
        <TextField
          label="Date"
          type="date"
          name="date"
          max={today}
          value={values.date}
          error={errors.date}
          onChange={handleChange}
          readOnly={pending}
        />
        <SelectField
          label="Time slot"
          name="slot"
          options={TIME_SLOTS}
          value={values.slot}
          error={errors.slot}
          onChange={handleChange}
          disabled={pending}
        />
        <TextField
          label="Glucose value (mg/dl)"
          name="value"
          inputMode="numeric"
          autoComplete="off"
          data-autofocus
          hint="A whole number from 40 to 600."
          value={values.value}
          error={errors.value}
          onChange={handleChange}
          readOnly={pending}
        />
        <div className="dialog__actions">
          <button
            type="button"
            className="button button--quiet"
            onClick={onClose}
            disabled={pending}
          >
            Cancel
          </button>
          <button type="submit" className="button" disabled={pending}>
            {pending ? 'Saving…' : editing ? 'Save changes' : 'Add reading'}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
