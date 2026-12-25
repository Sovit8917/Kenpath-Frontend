import { slotsForDay } from '@/features/readings/model';

export default function DailyDetails({ date, readings }) {
  return (
    <table className="table">
      <caption className="visually-hidden">Readings by time slot</caption>
      <thead>
        <tr>
          <th scope="col">Time slot</th>
          <th scope="col">mg/dl</th>
        </tr>
      </thead>
      <tbody>
        {slotsForDay(readings, date).map(({ value, label, reading }) => (
          <tr key={value}>
            <th scope="row">{label}</th>
            <td>{reading ? reading.value : <span className="muted">Not recorded</span>}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
