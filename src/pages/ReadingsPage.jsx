import { useState } from 'react';
import { useSearchParams } from 'react-router';
import PageHeader from '@/components/ui/PageHeader';
import DateNavigator from '@/features/readings/DateNavigator';
import DayLog from '@/features/readings/DayLog';
import DeleteReadingDialog from '@/features/readings/DeleteReadingDialog';
import ReadingFormDialog from '@/features/readings/ReadingFormDialog';
import { useReadingsDay } from '@/features/readings/useReadingsDay';
import { isCalendarDate } from '@/utils/calendar';

export default function ReadingsPage() {
  const [params, setParams] = useSearchParams();
  const requested = params.get('date');
  const selected = isCalendarDate(requested) ? requested : null;
  const { data, error, loading, reload } = useReadingsDay(selected);
  // { type: 'edit' | 'delete', reading }; adding is an edit of a reading without an id.
  const [dialog, setDialog] = useState(null);
  const [notice, setNotice] = useState('');

  const today = data?.today;
  const date = today && (selected && selected <= today ? selected : today);
  // While a refresh of the same day is in flight, keep showing what we have.
  const ready = data && data.selected === selected;

  const selectDate = (next) => {
    setNotice('');
    setParams(next === today ? {} : { date: next });
  };

  const openDialog = (type, reading) => {
    setNotice('');
    setDialog({ type, reading });
  };

  const closeDialog = () => setDialog(null);

  const finish = (message, savedDate = date) => {
    closeDialog();
    setNotice(message);
    if (savedDate !== date) setParams(savedDate === today ? {} : { date: savedDate });
    else reload();
  };

  let content;
  if (error) {
    content = (
      <div className="panel" role="alert">
        <p>{error.message}</p>
        <button type="button" className="button" onClick={reload}>
          Try again
        </button>
      </div>
    );
  } else if (!ready) {
    content = (
      <p className="status-page" role="status">
        Loading readings…
      </p>
    );
  } else {
    content = (
      <DayLog
        date={data.date}
        readings={data.readings}
        onAdd={(slot) => openDialog('edit', { date: data.date, slot })}
        onEdit={(reading) => openDialog('edit', reading)}
        onDelete={(reading) => openDialog('delete', reading)}
      />
    );
  }

  return (
    <>
      <PageHeader
        title="Readings"
        description="Record up to four blood glucose readings per day."
      />
      {today && <DateNavigator date={date} today={today} onSelect={selectDate} />}
      <div role="status" aria-busy={loading}>
        {notice && <p className="notice">{notice}</p>}
      </div>
      {content}
      {dialog?.type === 'edit' && (
        <ReadingFormDialog
          reading={dialog.reading}
          today={today}
          onSaved={(saved, message) => finish(message, saved.date)}
          onStale={reload}
          onClose={closeDialog}
        />
      )}
      {dialog?.type === 'delete' && (
        <DeleteReadingDialog
          reading={dialog.reading}
          onDeleted={finish}
          onStale={reload}
          onClose={closeDialog}
        />
      )}
    </>
  );
}
