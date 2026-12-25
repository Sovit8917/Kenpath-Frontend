import { TIME_SLOTS } from '@/constants/slots';

const RECENT_LIMIT = 8;
const slotOrder = (value) => TIME_SLOTS.findIndex((slot) => slot.value === value);

export const slotLabel = (value) => TIME_SLOTS[slotOrder(value)]?.label ?? value;

/** All four slots in day order, each with that day's reading if there is one. */
export const slotsForDay = (readings, day) =>
  TIME_SLOTS.map((slot) => ({
    ...slot,
    reading: readings.find((r) => r.date === day && r.slot === slot.value),
  }));

/** Newest first: by date, then by the later time slot. */
export const recentReadings = (readings) =>
  [...readings]
    .sort((a, b) => b.date.localeCompare(a.date) || slotOrder(b.slot) - slotOrder(a.slot))
    .slice(0, RECENT_LIMIT);
