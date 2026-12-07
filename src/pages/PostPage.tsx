import { Link, useParams } from "react-router-dom";
import { ApiError, mensajeHumano } from "../api/client";
import { obtenerPublicado } from "../api/posts";
import { Cargando, ErrorCaja, Vacio } from "../components/Estados";
import { formatearFecha } from "../lib/format";
import { useAsync } from "../hooks/useAsync";

/** Un solo elemento, foco total: columna de lectura de ~65 caracteres y enlace directo por slug. */
export function PostPage() {
  const { slug = "" } = useParams();
  const post = useAsync(() => obtenerPublicado(slug), slug);

  if (post.loading) return <div className="container seccion"><Cargando /></div>;

  if (post.error !== undefined) {
    const noExiste = post.error instanceof ApiError && post.error.status === 404;
    return (
      <div className="container seccion">
        {noExiste ? (
          <Vacio
            titulo="Esta entrada no existe"
            texto="Puede que el enlace esté mal escrito o que la entrada ya no esté publicada."
            accion={<Link to="/devblog" className="btn btn-primary">Ver todas las entradas</Link>}
          />
        ) : (
          <ErrorCaja mensaje={mensajeHumano(post.error)} onReintentar={post.reload} />
        )}
      </div>
    );
  }

  const p = post.data;
  if (!p) return null;
  const parrafos = p.content.split(/\n{2,}/).filter((t) => t.trim() !== "");

  return (
    <article className="container seccion articulo">
      <Link to="/devblog" className="enlace">← Todas las entradas</Link>
      <h1>{p.title}</h1>
      <p className="meta">
        {formatearFecha(p.date)}
        {p.readingTime && ` · ${p.readingTime} de lectura`}
      </p>
      {p.tags.length > 0 && (
        <ul className="chips" aria-label="Etiquetas">
          {p.tags.map((t) => (
            <li key={t}>
              <Link to={`/devblog?tag=${encodeURIComponent(t)}`} className="chip">{t}</Link>
            </li>
          ))}
        </ul>
      )}
      <div className="cuerpo">
        {parrafos.map((t, i) => (
          <p key={i}>{t}</p>
        ))}
      </div>
    </article>
  );
}
