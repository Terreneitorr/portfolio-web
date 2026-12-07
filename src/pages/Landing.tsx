import { Link } from "react-router-dom";
import { listarPublicados } from "../api/posts";
import { mensajeHumano } from "../api/client";
import { ErrorCaja, Cargando } from "../components/Estados";
import { PostCard } from "../components/PostCard";
import { Thumb } from "../components/Thumb";
import { habilidades, profile, proyectos } from "../content/profile";
import { useAsync } from "../hooks/useAsync";

export function Landing() {
  const posts = useAsync(listarPublicados, "landing");
  const ultimo = posts.data?.[0];

  return (
    <>
      <section className="container hero">
        <div className="avatar" aria-hidden={profile.avatar === null}>
          {profile.avatar ? <img src={profile.avatar} alt={profile.name} /> : profile.initials}
        </div>
        <div>
          <h1>{profile.name}</h1>
          <p className="rol">{profile.role}</p>
          <p className="lead">{profile.tagline}</p>
          <div className="fila">
            <Link to="/devblog" className="btn btn-primary">
              Leer el DevBlog
            </Link>
            <a href={`mailto:${profile.email}`} className="btn btn-outline">
              Contacto
            </a>
          </div>
        </div>
      </section>

      <section id="sobre-mi" className="container seccion">
        <h2>Sobre mí</h2>
        <p className="texto-columna">{profile.about}</p>
      </section>

      <section id="habilidades" className="container seccion">
        <h2>Habilidades</h2>
        <ul className="habilidades">
          {habilidades.map((h) => (
            <li key={h.nombre} className="habilidad">
              <h3>{h.nombre}</h3>
              <div className="barra" role="img" aria-label={`Nivel ${h.nivel} de 100`}>
                <span style={{ width: `${h.nivel}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="proyectos" className="container seccion">
        <h2>Proyectos</h2>
        <ul className="rejilla">
          {proyectos.map((p) => (
            <li key={p.titulo} className="proyecto">
              <Thumb src={p.imagen} alt={p.titulo} className="thumb thumb-ancho" />
              <h3>{p.titulo}</h3>
              <p>{p.descripcion}</p>
              <ul className="chips">
                {p.tags.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
              {p.url && (
                <a href={p.url} target="_blank" rel="noreferrer" className="enlace">
                  Ver proyecto →
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="container seccion seccion-final">
        <h2>Lo último del DevBlog</h2>
        {posts.loading && <Cargando />}
        {posts.error !== undefined && <ErrorCaja mensaje={mensajeHumano(posts.error)} onReintentar={posts.reload} />}
        {ultimo && <PostCard post={ultimo} />}
        {posts.data?.length === 0 && <p className="texto-suave">Todavía no hay entradas publicadas.</p>}
        <p>
          <Link to="/devblog" className="enlace">
            Ver todas las entradas →
          </Link>
        </p>
      </section>
    </>
  );
}
