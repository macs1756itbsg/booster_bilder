export function parseValueToMs(value: string) {
  const num = parseInt(value);
  if (value.endsWith("h")) return num * 60 * 60 * 1000;
  if (value.endsWith("d")) return num * 24 * 60 * 60 * 1000;
  return 0;
}

export function getPublicationDates(startDate: Date, gapValue: string) {
  let currentDate = new Date(startDate);
  currentDate = new Date(currentDate.getTime() + parseValueToMs(gapValue));
  return currentDate;
}
