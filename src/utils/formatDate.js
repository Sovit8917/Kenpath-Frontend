const formatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

/** Formats a YYYY-MM-DD calendar date without shifting it into the browser's time zone. */
export const formatDate = (day) => formatter.format(new Date(`${day}T00:00:00Z`));
