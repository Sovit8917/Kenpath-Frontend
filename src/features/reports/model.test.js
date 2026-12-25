import { describe, expect, it } from 'vitest';
import { groupByDay } from './model';
import { findPeriod } from './periods';

const reading = (date, slot, value) => ({ id: `${date}-${slot}`, date, slot, value });

describe('report model', () => {
  it('groups readings into one row per date, oldest first', () => {
    const days = groupByDay([
      reading('2026-03-02', 'AFTER_DINNER', 140),
      reading('2026-03-01', 'AFTER_LUNCH', 120),
      reading('2026-03-02', 'MORNING_FASTING', 95),
    ]);
    expect(days.map((day) => day.date)).toEqual(['2026-03-01', '2026-03-02']);
    expect(days[1].slots.map((slot) => slot.reading?.value)).toEqual([
      95,
      undefined,
      undefined,
      140,
    ]);
  });

  it('returns no rows for an empty period', () => {
    expect(groupByDay([])).toEqual([]);
  });

  it('falls back to the daily report for an unknown period', () => {
    expect(findPeriod('previous-month').id).toBe('previous-month');
    expect(findPeriod('weekly').id).toBe('daily');
  });
});
