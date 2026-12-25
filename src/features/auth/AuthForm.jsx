import { useState } from 'react';
import TextField from '@/components/ui/TextField';

export default function AuthForm({ fields, validate, onSubmit, submitLabel, pendingLabel }) {
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map((field) => [field.name, ''])),
  );
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [pending, setPending] = useState(false);

  const handleChange = ({ target }) => {
    setValues((current) => ({ ...current, [target.name]: target.value }));
    setErrors((current) => ({ ...current, [target.name]: '' }));
  };

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending) return;
    const found = validate(values);
    setErrors(found);
    setFormError('');
    const [firstInvalid] = Object.keys(found);
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid].focus();
      return;
    }
    setPending(true);
    try {
      await onSubmit(values);
    } catch (error) {
      setFormError(error.message);
      setPending(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {formError && (
        <p className="alert" role="alert">
          {formError}
        </p>
      )}
      {fields.map((field) => (
        <TextField
          key={field.name}
          {...field}
          value={values[field.name]}
          error={errors[field.name]}
          onChange={handleChange}
          readOnly={pending}
        />
      ))}
      <button type="submit" className="button" disabled={pending}>
        {pending ? pendingLabel : submitLabel}
      </button>
    </form>
  );
}
