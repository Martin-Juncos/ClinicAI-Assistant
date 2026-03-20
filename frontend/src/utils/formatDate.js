const formatter = new Intl.DateTimeFormat("es-AR", {
  hour: "2-digit",
  minute: "2-digit",
});

export function formatMessageTime(dateValue) {
  if (!dateValue) {
    return "";
  }

  return formatter.format(new Date(dateValue));
}
