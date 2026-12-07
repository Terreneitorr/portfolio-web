import { formatearFecha, textoGuardado, tiempoDeLectura } from "./format";

describe("formatearFecha", () => {
  it("escribe la fecha en español", () => {
    expect(formatearFecha("2026-10-05T12:00:00")).toBe("5 de octubre de 2026");
  });
  it("devuelve vacío si la fecha es inválida", () => {
    expect(formatearFecha("no es fecha")).toBe("");
  });
});

describe("tiempoDeLectura", () => {
  it("mínimo 1 min", () => expect(tiempoDeLectura("hola")).toBe("1 min"));
  it("redondea hacia arriba a 200 palabras por minuto", () => {
    expect(tiempoDeLectura("palabra ".repeat(450))).toBe("3 min");
  });
});

describe("textoGuardado", () => {
  it("indica 'hace un momento' durante el primer minuto", () => {
    expect(textoGuardado(0, 30_000)).toBe("Guardado hace un momento");
  });
  it("pasa a minutos", () => expect(textoGuardado(0, 5 * 60_000)).toBe("Guardado hace 5 min"));
});
