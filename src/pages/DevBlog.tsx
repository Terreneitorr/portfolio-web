import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { mensajeHumano } from "../api/client";
import { listarPublicados } from "../api/posts";
import { Cargando, ErrorCaja, Vacio } from "../components/Estados";
import { PostCard } from "../components/PostCard";
import { useAsync } from "../hooks/useAsync";

/** Un solo propósito: mostrar una lista. El buscador y la etiqueta viven en la URL
 *  (?q=…&tag=…), así recargar o compartir el enlace conserva la vista. */
export function DevBlog() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const tag = params.get("tag") ?? "";
  const posts = useAsync(listarPublicados, "devblog");

  const etiquetas = useMemo(
    () => [...new Set((posts.data ?? []).flatMap((p) => p.tags))].sort(),
    [posts.data],
  );

  const visibles = useMemo(() => {
    const termino = q.trim().toLowerCase();
    return (posts.data ?? []).filter(
      (p) =>
        (!tag || p.tags.includes(tag)) &&
        (!termino || `${p.title} ${p.excerpt}`.toLowerCase().includes(termino)),
    );
  }, [posts.data, q, tag]);

  const cambiar = (clave: string, valor: string) => {
    const siguiente = new URLSearchParams(params);
    if (valor) siguiente.set(clave, valor);
    else siguiente.delete(clave);
    setParams(siguiente, { replace: true });
  };
  const hayFiltros = q !== "" || tag !== "";

  return (
    <div className="container seccion">
      <h1>DevBlog</h1>
      <p className="texto-columna texto-suave">Lo que voy aprendiendo mientras construyo proyectos.</p>

      {posts.loading && <Cargando />}
      {posts.error !== undefined && <ErrorCaja mensaje={mensajeHumano(posts.error)} onReintentar={posts.reload} />}

      {posts.data && posts.data.length === 0 && (
        <Vacio titulo="Aún no hay entradas publicadas" texto="Cuando se publique la primera, aparecerá aquí." />
      )}

      {posts.data && posts.data.length > 0 && (
        <>
          <div className="filtros">
            <label className="visualmente-oculto" htmlFor="buscar">
              Buscar entradas
            </label>
            <input
              id="buscar"
              type="search"
              placeholder="Buscar por título o resumen"
              value={q}
              onChange={(e) => cambiar("q", e.target.value)}
            />
            <ul className="chips" aria-label="Filtrar por etiqueta">
              {etiquetas.map((t) => (
                <li key={t}>
                  <button
                    type="button"
                    className={t === tag ? "chip chip-activo" : "chip"}
                    aria-pressed={t === tag}
                    onClick={() => cambiar("tag", t === tag ? "" : t)}
                  >
                    {t}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {visibles.length === 0 ? (
            <Vacio
              titulo="Sin resultados"
              texto="Ninguna entrada coincide con tu búsqueda."
              accion={
                <button type="button" className="btn btn-outline" onClick={() => setParams({}, { replace: true })}>
                  Quitar filtros
                </button>
              }
            />
          ) : (
            <ul className="lista-posts" aria-live="polite">
              {visibles.map((p, i) => (
                <li key={p.slug}>
                  <PostCard post={p} destacado={i === 0 && !hayFiltros} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
