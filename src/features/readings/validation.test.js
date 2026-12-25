import { describe, expect, it } from 'vitest';
import { addDays, isCalendarDate } from '@/utils/calendar';
import { MESSAGES, validateReading } from './validation';

const TODAY = '2026-03-10';
const valid = { date: TODAY, slot: 'AFTER_LUNCH', value: '120' };
const check = (change) => validateReading({ ...valid, ...change }, TODAY);

describe('reading validation', () => {
  it('accepts the range limits', () => {
    expect(check({ value: '40' })).toEqual({});
    expect(check({ value: '600' })).toEqual({});
  });

  it('asks for a missing value', () => {
    expect(check({ value: '  ' }).value).toBe(MESSAGES.VALUE_REQUIRED);
  });

  it.each(['39', '601', '120.5', '-50', '1e2', 'abc'])('rejects %s', (value) => {
    expect(check({ value }).value).toBe(MESSAGES.VALUE_RANGE);
  });

  it('rejects future and missing dates', () => {
    expect(check({ date: '2026-03-11' }).date).toBe(MESSAGES.DATE_FUTURE);
    expect(check({ date: '' }).date).toBe(MESSAGES.DATE_INVALID);
  });

  it('requires a known time slot', () => {
    expect(check({ slot: '' }).slot).toBe(MESSAGES.SLOT_INVALID);
  });
});

describe('calendar dates', () => {
  it('steps across month and leap-year boundaries', () => {
    expect(addDays('2028-03-01', -1)).toBe('2028-02-29');
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
  });

  it('rejects impossible dates', () => {
    expect(isCalendarDate('2026-02-30')).toBe(false);
    expect(isCalendarDate('10-03-2026')).toBe(false);
  });
});
