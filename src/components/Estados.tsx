import type { ReactNode } from "react";

export function Cargando({ texto = "Cargando…" }: { texto?: string }) {
  return (
    <div className="estado" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <p>{texto}</p>
    </div>
  );
}

/** Error en rojo junto con qué hacer: reintentar. */
export function ErrorCaja({ mensaje, onReintentar }: { mensaje: string; onReintentar?: () => void }) {
  return (
    <div className="estado estado-error" role="alert">
      <p>{mensaje}</p>
      {onReintentar && (
        <button type="button" className="btn btn-outline" onClick={onReintentar}>
          Reintentar
        </button>
      )}
    </div>
  );
}

/** Un estado vacío educa: dice por qué no hay nada y ofrece la acción directa. */
export function Vacio({ titulo, texto, accion }: { titulo: string; texto: string; accion?: ReactNode }) {
  return (
    <div className="estado">
      <h3>{titulo}</h3>
      <p>{texto}</p>
      {accion}
    </div>
  );
}
