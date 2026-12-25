import { slotOrder } from '@/features/readings/model';

const RECENT_LIMIT = 8;

/** Newest first: by date, then by the later time slot. */
export const recentReadings = (readings) =>
  [...readings]
    .sort((a, b) => b.date.localeCompare(a.date) || slotOrder(b.slot) - slotOrder(a.slot))
    .slice(0, RECENT_LIMIT);
