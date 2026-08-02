/**
 * Format a date string for display.
 * Matches the previous react-moment "MMMM DD, YYYY" format.
 * @param {string} dateStr - ISO date string or any Date-parseable string
 * @returns {string} e.g. "January 05, 2023"
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
    timeZone: 'UTC',
  }).format(date);
};
