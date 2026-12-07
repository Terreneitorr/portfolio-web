import { SLUG_REGEX, parsearTags, slugify } from "./slug";

describe("slugify", () => {
  it("quita acentos y signos", () => expect(slugify("¿Cómo diseñé mi API?")).toBe("como-disene-mi-api"));
  it("colapsa espacios y guiones", () => expect(slugify("  Hola   --  mundo ")).toBe("hola-mundo"));
  it("siempre produce un slug válido o vacío", () => {
    for (const t of ["Árbol 2.0", "100% real", "---", "ñandú"]) {
      const s = slugify(t);
      expect(s === "" || SLUG_REGEX.test(s)).toBe(true);
    }
  });
  it("respeta el máximo de 120 caracteres", () => {
    expect(slugify("a".repeat(300)).length).toBeLessThanOrEqual(120);
  });
});

describe("parsearTags", () => {
  it("normaliza y quita repetidas", () => {
    expect(parsearTags("API, backend , api,, ")).toEqual(["api", "backend"]);
  });
});
