export function isValidAge(age: unknown): boolean {
  if (typeof age !== "number" || isNaN(age)) return false;
  return age >= 18 && age <= 60;
}
