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

export function normalizeDomain(domain: string) {
  if (!domain) return null;

  if (!domain.startsWith("http")) {
    domain = "https://" + domain;
  }

  try {
    const { hostname } = new URL(domain);

    return hostname.replace(/^www\./, "");
  } catch (err) {
    console.error("Invalid domain:", domain);
    return null;
  }
}
