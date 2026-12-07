const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

/** "2026-10-05T12:00:00Z" → "5 de octubre de 2026" (en la zona horaria de quien lo ve). */
export function formatearFecha(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`;
}

/** Minutos de lectura a ~200 palabras por minuto, mínimo 1. */
export function tiempoDeLectura(texto: string): string {
  const palabras = texto.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(palabras / 200))} min`;
}

/** Texto de estado del autoguardado. */
export function textoGuardado(guardadoEn: number, ahora: number): string {
  const segundos = (ahora - guardadoEn) / 1000;
  if (segundos < 60) return "Guardado hace un momento";
  const minutos = Math.floor(segundos / 60);
  return minutos < 60 ? `Guardado hace ${minutos} min` : "Guardado hace más de una hora";
}
