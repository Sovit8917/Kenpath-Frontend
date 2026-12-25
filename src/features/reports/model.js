import { slotsForDay } from '@/features/readings/model';

/** One entry per date that has readings, oldest first, each with all four slots. */
export const groupByDay = (readings) =>
  [...new Set(readings.map((reading) => reading.date))]
    .sort()
    .map((date) => ({ date, slots: slotsForDay(readings, date) }));
