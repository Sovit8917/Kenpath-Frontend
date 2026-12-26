import { Link } from 'react-router';
import { ROUTES } from '@/constants/routes';
import { recentReadings } from '@/features/dashboard/model';
import { slotLabel } from '@/features/readings/model';
import { formatDate } from '@/utils/formatDate';

export default function RecentReadings({ readings }) {
  return (
    <section className="panel" aria-labelledby="recent-title">
      <div className="panel__head">
        <h2 id="recent-title">Recent readings</h2>
        <Link to={ROUTES.READINGS}>Go to readings</Link>
      </div>
      {readings.length === 0 ? (
        <p className="empty">No readings recorded yet.</p>
      ) : (
        <div className="table-scroll">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Time slot</th>
                <th scope="col">mg/dl</th>
              </tr>
            </thead>
            <tbody>
              {recentReadings(readings).map((reading) => (
                <tr key={reading.id}>
                  <td>{formatDate(reading.date)}</td>
                  <td>{slotLabel(reading.slot)}</td>
                  <td>{reading.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
