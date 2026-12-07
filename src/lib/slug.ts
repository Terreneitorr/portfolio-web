export const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** "¿Cómo diseñé mi API?" → "como-disene-mi-api" (kebab-case sin acentos, máx. 120). */
export function slugify(titulo: string): string {
  return titulo
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120)
    .replace(/-+$/g, "");
}

/** "api, Backend, api" → ["api", "backend"] (misma regla que el dominio de la API). */
export function parsearTags(texto: string): string[] {
  const limpias = texto.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
  return [...new Set(limpias)];
}
