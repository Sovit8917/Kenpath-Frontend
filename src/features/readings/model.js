import { TIME_SLOTS } from '@/constants/slots';

export const MAX_READINGS_PER_DAY = TIME_SLOTS.length;

export const slotOrder = (value) => TIME_SLOTS.findIndex((slot) => slot.value === value);

export const slotLabel = (value) => TIME_SLOTS[slotOrder(value)]?.label ?? value;

/** All four slots in day order, each with that day's reading if there is one. */
export const slotsForDay = (readings, day) =>
  TIME_SLOTS.map((slot) => ({
    ...slot,
    reading: readings.find((r) => r.date === day && r.slot === slot.value),
  }));
