import { useState } from 'react';
import { readingsApi } from '@/api/readings.api';
import Dialog from '@/components/ui/Dialog';
import { slotLabel } from '@/features/readings/model';
import { formatDate } from '@/utils/formatDate';

export default function DeleteReadingDialog({ reading, onDeleted, onStale, onClose }) {
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  async function handleDelete() {
    setPending(true);
    setError('');
    try {
      await readingsApi.remove(reading.id);
      onDeleted('Reading deleted.');
    } catch (failure) {
      setError(failure.message);
      setPending(false);
      if (failure.status === 404) onStale();
    }
  }

  return (
    <Dialog title="Delete reading?" onClose={onClose} busy={pending}>
      <p>
        {slotLabel(reading.slot)} on {formatDate(reading.date)}: <strong>{reading.value}</strong>{' '}
        mg/dl. This cannot be undone.
      </p>
      {error && (
        <p className="alert" role="alert">
          {error}
        </p>
      )}
      <div className="dialog__actions">
        <button
          type="button"
          className="button button--quiet"
          onClick={onClose}
          disabled={pending}
          data-autofocus
        >
          Cancel
        </button>
        <button
          type="button"
          className="button button--danger"
          onClick={handleDelete}
          disabled={pending}
        >
          {pending ? 'Deleting…' : 'Delete reading'}
        </button>
      </div>
    </Dialog>
  );
}
