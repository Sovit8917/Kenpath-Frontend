import { TIME_SLOTS } from '@/constants/slots';
import { isCalendarDate } from '@/utils/calendar';

// Wording matches the backend (reading.validator.js and reading.service.js).
export const MESSAGES = Object.freeze({
  VALUE_REQUIRED: 'Please enter a glucose value.',
  VALUE_RANGE: 'Value must be between 40 and 600 mg/dl.',
  DATE_INVALID: 'Please enter a valid date.',
  DATE_FUTURE: 'Date cannot be in the future.',
  SLOT_INVALID: 'Please select a valid time slot.',
  DAY_FULL: 'You can add only 4 readings per day.',
});

function valueError(input) {
  const text = input.trim();
  if (!text) return MESSAGES.VALUE_REQUIRED;
  // Digits only: rejects decimals, signs and exponent notation.
  const value = Number(text);
  if (!/^\d+$/.test(text) || value < 40 || value > 600) return MESSAGES.VALUE_RANGE;
  return '';
}

function dateError(date, today) {
  if (!isCalendarDate(date)) return MESSAGES.DATE_INVALID;
  return date > today ? MESSAGES.DATE_FUTURE : '';
}

/** Returns only the fields that have an error, in the order they appear on the form. */
export function validateReading({ date, slot, value }, today) {
  const errors = {
    date: dateError(date, today),
    slot: TIME_SLOTS.some((s) => s.value === slot) ? '' : MESSAGES.SLOT_INVALID,
    value: valueError(value),
  };
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message));
}
