import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { eliminar, listarTodos } from "../../api/admin";
import { mensajeHumano } from "../../api/client";
import { Cargando, ErrorCaja, Vacio } from "../../components/Estados";
import { useAsync } from "../../hooks/useAsync";
import { useRedirigirSiSinSesion } from "../../hooks/useRedirigirSiSinSesion";
import { formatearFecha } from "../../lib/format";

const SEGUNDOS_PARA_DESHACER = 6;
type Filtro = "todas" | "publicadas" | "borradores";

export function AdminPosts() {
  const [params, setParams] = useSearchParams();
  const filtro = (["publicadas", "borradores"].includes(params.get("estado") ?? "")
    ? params.get("estado")
    : "todas") as Filtro;

  const lista = useAsync(listarTodos, "admin-lista");
  useRedirigirSiSinSesion(lista.error);

  // Eliminar es reversible: se oculta ya, y el borrado real ocurre tras unos segundos.
  const [ocultos, setOcultos] = useState<string[]>([]);
  const [aviso, setAviso] = useState<{ slug: string; titulo: string } | null>(null);
  const [fallo, setFallo] = useState("");
  const temporizador = useRef<number | null>(null);
  const pendiente = useRef<string | null>(null);

  const borrarDeVerdad = useCallback(async (slug: string) => {
    try {
      await eliminar(slug);
    } catch (e) {
      setOcultos((o) => o.filter((s) => s !== slug));
      setFallo(`No pudimos eliminar la entrada. ${mensajeHumano(e)}`);
    }
  }, []);

  const confirmarPendiente = useCallback(() => {
    if (temporizador.current !== null) window.clearTimeout(temporizador.current);
    temporizador.current = null;
    const slug = pendiente.current;
    pendiente.current = null;
    setAviso(null);
    if (slug) void borrarDeVerdad(slug);
  }, [borrarDeVerdad]);

  // Si la persona se va de la página con un borrado pendiente, se completa.
  useEffect(() => () => {
    if (pendiente.current) void eliminar(pendiente.current).catch(() => undefined);
    if (temporizador.current !== null) window.clearTimeout(temporizador.current);
  }, []);

  const pedirEliminar = (slug: string, titulo: string) => {
    if (pendiente.current) confirmarPendiente(); // uno a la vez
    setFallo("");
    setOcultos((o) => [...o, slug]);
    setAviso({ slug, titulo });
    pendiente.current = slug;
    temporizador.current = window.setTimeout(confirmarPendiente, SEGUNDOS_PARA_DESHACER * 1000);
  };

  const deshacer = () => {
    if (temporizador.current !== null) window.clearTimeout(temporizador.current);
    temporizador.current = null;
    if (aviso) setOcultos((o) => o.filter((s) => s !== aviso.slug));
    pendiente.current = null;
    setAviso(null);
  };

  const visibles = useMemo(
    () =>
      (lista.data ?? [])
        .filter((p) => !ocultos.includes(p.slug))
        .filter((p) => filtro === "todas" || (filtro === "publicadas") === p.published),
    [lista.data, ocultos, filtro],
  );
  const total = (lista.data ?? []).filter((p) => !ocultos.includes(p.slug)).length;

  return (
    <>
      <div className="admin-cabecera">
        <h1>Entradas</h1>
        <Link to="/admin/entrada" className="btn btn-primary">
          Nueva entrada
        </Link>
      </div>

      {lista.loading && <Cargando />}
      {lista.error !== undefined && <ErrorCaja mensaje={mensajeHumano(lista.error)} onReintentar={lista.reload} />}
      {fallo && <ErrorCaja mensaje={fallo} />}

      {lista.data && total === 0 && (
        <Vacio
          titulo="Aún no tienes entradas"
          texto="Escribe la primera: se guarda sola como borrador y tú decides cuándo publicarla."
          accion={
            <Link to="/admin/entrada" className="btn btn-primary">
              Escribir la primera entrada
            </Link>
          }
        />
      )}

      {lista.data && total > 0 && (
        <>
          <div className="pestanas" role="group" aria-label="Filtrar por estado">
            {(["todas", "publicadas", "borradores"] as const).map((f) => (
              <button
                key={f}
                type="button"
                className={f === filtro ? "chip chip-activo" : "chip"}
                aria-pressed={f === filtro}
                onClick={() => setParams(f === "todas" ? {} : { estado: f }, { replace: true })}
              >
                {f[0].toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          {visibles.length === 0 ? (
            <Vacio titulo="Nada en esta vista" texto="No hay entradas con ese estado." />
          ) : (
            <ul className="tabla-posts">
              {visibles.map((p) => (
                <li key={p.slug} className="fila-post">
                  <div>
                    <Link to={`/admin/entrada/${p.slug}`} className="fila-post-titulo">
                      {p.title}
                    </Link>
                    <p className="meta">
                      {formatearFecha(p.updated_at)} · /{p.slug}
                    </p>
                  </div>
                  <span className={p.published ? "estado-chip estado-publicado" : "estado-chip estado-borrador"}>
                    {p.published ? "Publicada" : "Borrador"}
                  </span>
                  <div className="fila">
                    <Link to={`/admin/entrada/${p.slug}`} className="btn btn-outline btn-chico">
                      Editar
                    </Link>
                    <button type="button" className="btn btn-texto btn-chico" onClick={() => pedirEliminar(p.slug, p.title)}>
                      Eliminar
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {aviso && (
        <div className="toast" role="status" aria-live="polite">
          <span>Se eliminó «{aviso.titulo}».</span>
          <button type="button" className="btn btn-chico btn-toast" onClick={deshacer}>
            Deshacer
          </button>
        </div>
      )}
    </>
  );
}
