import { Link } from "react-router-dom";
import type { PostSummary } from "../api/types";
import { formatearFecha } from "../lib/format";
import { Thumb } from "./Thumb";

export function PostCard({ post, destacado = false }: { post: PostSummary; destacado?: boolean }) {
  return (
    <Link to={`/devblog/${post.slug}`} className={destacado ? "post-card post-card-destacado" : "post-card"}>
      <Thumb src={post.image} alt={post.title} />
      <div className="post-card-texto">
        <p className="meta">
          {formatearFecha(post.date)}
          {post.readingTime && ` · ${post.readingTime}`}
        </p>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        {post.tags.length > 0 && (
          <ul className="chips" aria-label="Etiquetas">
            {post.tags.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  );
}
