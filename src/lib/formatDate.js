export function formatConferenceDate(rawDate) {
  if (!rawDate) return "Date à venir";

  const timestamp = Number(rawDate);
  const dateObj = !Number.isNaN(timestamp)
    ? new Date(timestamp)
    : new Date(rawDate);

  // Vérifie que la date est valide
  if (Number.isNaN(dateObj.getTime())) {
    return String(rawDate);
  }

  return dateObj.toLocaleDateString("fr-FR", {
    timeZone: "Europe/Paris",
    dateStyle: "long",
  });
}

