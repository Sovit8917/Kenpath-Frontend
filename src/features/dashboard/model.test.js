import { describe, expect, it } from 'vitest';
import { formatDate } from '@/utils/formatDate';
import { slotsForDay } from '@/features/readings/model';
import { recentReadings } from './model';

const reading = (date, slot) => ({ id: `${date}-${slot}`, date, slot, value: 100 });
const readings = [
  reading('2026-03-01', 'AFTER_DINNER'),
  reading('2026-03-02', 'MORNING_FASTING'),
  reading('2026-03-02', 'AFTER_LUNCH'),
];

describe('dashboard model', () => {
  it('places a day’s readings into the four slots', () => {
    const slots = slotsForDay(readings, '2026-03-02');
    expect(slots.map((s) => Boolean(s.reading))).toEqual([true, false, true, false]);
  });

  it('orders recent readings newest first', () => {
    expect(recentReadings(readings).map((r) => r.id)).toEqual([
      '2026-03-02-AFTER_LUNCH',
      '2026-03-02-MORNING_FASTING',
      '2026-03-01-AFTER_DINNER',
    ]);
  });

  it('formats calendar dates without shifting them', () => {
    expect(formatDate('2026-03-01')).toBe('1 Mar 2026');
  });
});
