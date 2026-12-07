/** Cliente HTTP mínimo. Siempre llama a rutas relativas (/api/...): en desarrollo las reenvía
 *  Vite y en producción las reenvía Vercel, así el navegador ve un solo origen. */

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  let respuesta: Response;
  try {
    respuesta = await fetch(path, {
      ...init,
      credentials: "same-origin",
      headers: { Accept: "application/json", ...(init.body ? { "Content-Type": "application/json" } : {}), ...init.headers },
    });
  } catch {
    throw new ApiError(0, "Sin conexión con el servidor.");
  }

  if (!respuesta.ok) {
    let mensaje = "";
    try {
      const cuerpo = (await respuesta.json()) as { error?: string };
      mensaje = cuerpo.error ?? "";
    } catch {
      /* el cuerpo no era JSON (p. ej. una página de error del proxy) */
    }
    throw new ApiError(respuesta.status, mensaje);
  }
  return (await respuesta.json()) as T;
}

/** Mensaje para personas: qué pasó y qué puede hacer, sin códigos ni jerga técnica. */
export function mensajeHumano(error: unknown): string {
  if (!(error instanceof ApiError)) return "Ocurrió algo inesperado. Inténtalo de nuevo.";
  switch (true) {
    case error.status === 0:
      return "No pudimos conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.";
    case error.status === 401:
      return "Tu sesión terminó. Inicia sesión de nuevo para continuar.";
    case error.status === 404:
      return "No encontramos lo que buscabas. Puede que ya no exista.";
    case error.status === 400 && error.message !== "":
      return error.message;
    case error.status >= 500:
      return "Algo falló de nuestro lado. Inténtalo en un momento.";
    default:
      return "No pudimos completar la acción. Inténtalo de nuevo.";
  }
}
