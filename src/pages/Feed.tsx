import { Link } from "react-router-dom";
import { mensajeHumano } from "../api/client";
import { listarPublicados } from "../api/posts";
import { Cargando, ErrorCaja } from "../components/Estados";
import { novedades } from "../content/profile";
import { useAsync } from "../hooks/useAsync";
import { formatearFecha } from "../lib/format";

interface Item {
  fecha: string;
  texto: string;
  enlace?: string;
}

/** Cronología inversa: entradas publicadas + notas cortas, lo más nuevo arriba. */
export function Feed() {
  const posts = useAsync(listarPublicados, "feed");

  const items: Item[] = [
    ...novedades,
    ...(posts.data ?? []).map((p) => ({ fecha: p.date, texto: `Publiqué: ${p.title}`, enlace: `/devblog/${p.slug}` })),
  ].sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());

  return (
    <div className="container seccion">
      <h1>Feed</h1>
      <p className="texto-columna texto-suave">Novedades, de la más reciente a la más antigua.</p>
      {posts.loading && <Cargando />}
      {posts.error !== undefined && (
        <ErrorCaja mensaje={`${mensajeHumano(posts.error)} Mientras tanto, estas son las notas guardadas.`} onReintentar={posts.reload} />
      )}
      <ol className="feed">
        {items.map((it) => (
          <li key={`${it.fecha}-${it.texto}`}>
            <time dateTime={it.fecha}>{formatearFecha(it.fecha)}</time>
            <p>
              {it.enlace ? <Link to={it.enlace} className="enlace">{it.texto}</Link> : it.texto}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
