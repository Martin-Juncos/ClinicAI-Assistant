const GREETING_PATTERNS = [
  "hola",
  "holaa",
  "buenas",
  "buen dia",
  "buen día",
  "buenas tardes",
  "buenas noches",
  "hello",
];

const THANKS_PATTERNS = [
  "gracias",
  "muchas gracias",
  "mil gracias",
  "te agradezco",
];

const GOODBYE_PATTERNS = [
  "chau",
  "chao",
  "adios",
  "adiós",
  "hasta luego",
  "nos vemos",
];

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[!?.,;:]+/g, "")
    .replace(/\s+/g, " ");
}

function matchesPatternSet(normalizedInput, patterns) {
  return patterns.some(
    (pattern) =>
      normalizedInput === normalizeText(pattern) ||
      normalizedInput.startsWith(`${normalizeText(pattern)} `),
  );
}

export function getSmallTalkReply(input) {
  const normalizedInput = normalizeText(input ?? "");

  if (!normalizedInput) {
    return null;
  }

  if (matchesPatternSet(normalizedInput, GREETING_PATTERNS)) {
    return "Hola, soy ClinicAI Assistant. Puedo ayudarte con horarios, especialidades, ubicación, turnos y otras consultas institucionales basadas en la documentación disponible.";
  }

  if (matchesPatternSet(normalizedInput, THANKS_PATTERNS)) {
    return "Con gusto. Si querés, podés seguir consultándome sobre información institucional de la clínica.";
  }

  if (matchesPatternSet(normalizedInput, GOODBYE_PATTERNS)) {
    return "Hasta luego. Cuando necesites información institucional de la clínica, acá voy a estar para ayudarte.";
  }

  return null;
}
