import { isValidAge } from "./ageValidator";

//
// Pruebas con CLASES DE EQUIVALENCIA
//
describe("Clases de Equivalencia", () => {
  test("CE1: Edad válida dentro del rango (30)", () => {
    expect(isValidAge(30)).toBe(true);
  });

  test("CE2: Edad menor a 18 (15)", () => {
    expect(isValidAge(15)).toBe(false);
  });

  test("CE3: Edad mayor a 60 (70)", () => {
    expect(isValidAge(70)).toBe(false);
  });

  test("CE4: Edad no numérica ('25')", () => {
    expect(isValidAge("25")).toBe(false);
  });

  test("CE5: Edad negativa (-5)", () => {
    expect(isValidAge(-5)).toBe(false);
  });

  test("CE6: Edad como null", () => {
    expect(isValidAge(null)).toBe(false);
  });

  test("CE7: Edad como undefined", () => {
    expect(isValidAge(undefined)).toBe(false);
  });

  test("CE8: Edad como NaN", () => {
    expect(isValidAge(NaN)).toBe(false);
  });
});

//
// Pruebas con VALORES EN LA FRONTERA
//
describe("Valores en la frontera", () => {
  test("Límite inferior válido (18)", () => {
    expect(isValidAge(18)).toBe(true);
  });

  test("Un valor antes del límite inferior (17)", () => {
    expect(isValidAge(17)).toBe(false);
  });

  test("Un valor después del límite inferior (19)", () => {
    expect(isValidAge(19)).toBe(true);
  });

  test("Límite superior válido (60)", () => {
    expect(isValidAge(60)).toBe(true);
  });

  test("Un valor antes del límite superior (59)", () => {
    expect(isValidAge(59)).toBe(true);
  });

  test("Un valor después del límite superior (61)", () => {
    expect(isValidAge(61)).toBe(false);
  });
});
