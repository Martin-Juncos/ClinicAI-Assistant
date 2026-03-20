export function toPgVector(vector) {
  return `[${vector.join(",")}]`;
}
