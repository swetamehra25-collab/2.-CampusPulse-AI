export function isValidDeadline(value) {
  if (value === null || value === undefined || value === '') return false;
  const date = new Date(value);
  return !Number.isNaN(date.getTime());
}
