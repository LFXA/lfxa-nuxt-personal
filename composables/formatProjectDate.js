// Project dates are plain days (YYYY-MM-DD). Formatting in UTC keeps the server
// and every visitor on the same day, whatever their time zone.
export const formatProjectDate = (date, locale) =>
  new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
