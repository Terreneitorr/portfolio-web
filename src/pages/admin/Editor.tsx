import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { crear, editar, obtener } from "../../api/admin";
import { ApiError, mensajeHumano } from "../../api/client";
import type { Post, PostInput } from "../../api/types";
import { Cargando, ErrorCaja } from "../../components/Estados";
import { useAsync } from "../../hooks/useAsync";
import { useRedirigirSiSinSesion } from "../../hooks/useRedirigirSiSinSesion";
import { textoGuardado, tiempoDeLectura } from "../../lib/format";
import { SLUG_REGEX, parsearTags, slugify } from "../../lib/slug";

const RETARDO_AUTOGUARDADO_MS = 1200;

export interface Borrador {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string; // texto separado por comas
  image: string;
  published: boolean;
}

export const VACIO: Borrador = { slug: "", title: "", excerpt: "", content: "", tags: "", image: "", published: false };

export function aBorrador(p: Post): Borrador {
  return {
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    content: p.content,
    tags: p.tags.join(", "),
    image: p.image ?? "",
    published: p.published,
  };
}

/** Qué falta para que la API acepte el borrador (en palabras de persona). */
export function faltantes(b: Borrador, esNuevo: boolean): string[] {
  const f: string[] = [];
  if (b.title.trim() === "") f.push("el título");
  if (b.excerpt.trim() === "") f.push("el resumen");
  if (b.content.trim() === "") f.push("el texto");
  if (esNuevo && !SLUG_REGEX.test(b.slug)) f.push("una dirección válida (solo minúsculas, números y guiones)");
  return f;
}

export function aEntrada(b: Borrador): PostInput {
  return {
    title: b.title.trim(),
    excerpt: b.excerpt.trim(),
    content: b.content,
    tags: parsearTags(b.tags),
    image: b.image.trim() === "" ? null : b.image.trim(),
    published: b.published,
    readingTime: tiempoDeLectura(b.content),
  };
}

const firma = (b: Borrador) => JSON.stringify(aEntrada(b)) + b.slug;

/** Carga la entrada (si se está editando una) y monta el formulario con esos datos. */
export function Editor() {
  const { slug } = useParams();
  if (!slug) return <Formulario key="nuevo" inicial={VACIO} slugInicial={null} />;
  return <CargarYEditar key={slug} slug={slug} />;
}

function CargarYEditar({ slug }: { slug: string }) {
  const post = useAsync(() => obtener(slug), slug);
  useRedirigirSiSinSesion(post.error);

  if (post.loading) return <Cargando texto="Abriendo la entrada…" />;
  if (post.error !== undefined) {
    const noExiste = post.error instanceof ApiError && post.error.status === 404;
    return (
      <>
        <ErrorCaja
          mensaje={noExiste ? "Esa entrada no existe. Puede que ya se haya eliminado." : mensajeHumano(post.error)}
          onReintentar={noExiste ? undefined : post.reload}
        />
        <p>
          <Link to="/admin" className="enlace">← Volver a las entradas</Link>
        </p>
      </>
    );
  }
  if (!post.data) return null;
  return <Formulario inicial={aBorrador(post.data)} slugInicial={slug} />;
}

type Estado = "reposo" | "guardando" | "error";

function Formulario({ inicial, slugInicial }: { inicial: Borrador; slugInicial: string | null }) {
  const navigate = useNavigate();
  const [b, setB] = useState<Borrador>(inicial);
  const [slugPersistido, setSlugPersistido] = useState<string | null>(slugInicial);
  const [slugManual, setSlugManual] = useState(false);
  const [firmaGuardada, setFirmaGuardada] = useState(slugInicial ? firma(inicial) : "");
  const [guardadoEn, setGuardadoEn] = useState<number | null>(() => (slugInicial ? Date.now() : null));
  const [estado, setEstado] = useState<Estado>("reposo");
  const [mensajeError, setMensajeError] = useState("");
  const [ahora, setAhora] = useState(() => Date.now());

  const bRef = useRef(b);
  const slugRef = useRef(slugInicial);
  const enCurso = useRef(false);
  useEffect(() => {
    bRef.current = b;
  });

  const esNuevo = slugPersistido === null;
  const falta = faltantes(b, esNuevo);
  const sucio = firma(b) !== firmaGuardada;

  const guardar = useCallback(
    async (parche: Partial<Borrador> = {}) => {
      const actual = { ...bRef.current, ...parche };
      if (enCurso.current || faltantes(actual, slugRef.current === null).length > 0) return;
      enCurso.current = true;
      setEstado("guardando");
      try {
        const entrada = aEntrada(actual);
        if (slugRef.current === null) {
          await crear(actual.slug, entrada);
          slugRef.current = actual.slug;
          setSlugPersistido(actual.slug);
          // Actualiza la barra de direcciones sin remontar el editor (el router no se entera,
          // y no hace falta: este componente ya conoce el slug). Recargar abre la entrada.
          window.history.replaceState(null, "", `/admin/entrada/${actual.slug}`);
        } else {
          await editar(slugRef.current, entrada);
        }
        if (Object.keys(parche).length > 0) setB((prev) => ({ ...prev, ...parche }));
        setFirmaGuardada(firma(actual));
        setGuardadoEn(Date.now());
        setEstado("reposo");
        setMensajeError("");
      } catch (e) {
        if (e instanceof ApiError && e.status === 401) {
          navigate(`/admin/login?next=${encodeURIComponent(window.location.pathname)}`, { replace: true });
          return;
        }
        setEstado("error");
        setMensajeError(mensajeHumano(e));
      } finally {
        enCurso.current = false;
      }
    },
    [navigate],
  );

  // Autoguardado: tras una pausa al escribir, si no falta nada y hay cambios.
  useEffect(() => {
    if (!sucio || falta.length > 0 || estado === "error") return;
    const id = window.setTimeout(() => void guardar(), RETARDO_AUTOGUARDADO_MS);
    return () => window.clearTimeout(id);
  }, [b, sucio, falta.length, estado, guardar]);

  // Reloj para el texto "Guardado hace…".
  useEffect(() => {
    const id = window.setInterval(() => setAhora(Date.now()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  // Avisa solo si hay algo que de verdad se perdería.
  useEffect(() => {
    if (!sucio) return;
    const aviso = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", aviso);
    return () => window.removeEventListener("beforeunload", aviso);
  }, [sucio]);

  const cambiar = (campo: keyof Borrador, valor: string) =>
    setB((prev) => {
      const siguiente = { ...prev, [campo]: valor };
      // La dirección sale del título mientras la entrada es nueva y nadie la haya tocado.
      if (campo === "title" && slugPersistido === null && !slugManual) siguiente.slug = slugify(valor);
      return siguiente;
    });

  let estadoTexto: string;
  if (estado === "guardando") estadoTexto = "Guardando…";
  else if (estado === "error") estadoTexto = "No se pudo guardar";
  else if (sucio && falta.length > 0) estadoTexto = `Aún sin guardar: falta ${falta[0]}`;
  else if (sucio) estadoTexto = "Cambios sin guardar…";
  else if (guardadoEn !== null) estadoTexto = textoGuardado(guardadoEn, ahora);
  else estadoTexto = "Se guarda sola en cuanto escribas el título, el resumen y el texto";

  const puedePublicar = falta.length === 0 && estado !== "guardando";

  return (
    <div className="editor">
      <div className="editor-barra">
        <Link to="/admin" className="enlace">
          ← Entradas
        </Link>
        <p className="estado-guardado" role="status" aria-live="polite">
          {estadoTexto}
        </p>
      </div>

      {estado === "error" && (
        <ErrorCaja mensaje={mensajeError} onReintentar={() => { setEstado("reposo"); void guardar(); }} />
      )}

      <div className="editor-cuerpo">
        <div className="editor-lienzo">
          <label className="visualmente-oculto" htmlFor="titulo">Título</label>
          <input
            id="titulo"
            className="campo-titulo"
            placeholder="Título de la entrada"
            maxLength={120}
            value={b.title}
            onChange={(e) => cambiar("title", e.target.value)}
          />
          <label className="visualmente-oculto" htmlFor="resumen">Resumen</label>
          <textarea
            id="resumen"
            className="campo-resumen"
            placeholder="Resumen corto: es lo que se ve en la lista del blog"
            maxLength={200}
            rows={2}
            value={b.excerpt}
            onChange={(e) => cambiar("excerpt", e.target.value)}
          />
          <p className="contador">{b.excerpt.length}/200</p>
          <label className="visualmente-oculto" htmlFor="texto">Texto</label>
          <textarea
            id="texto"
            className="campo-texto"
            placeholder="Escribe aquí. Deja una línea en blanco entre párrafos."
            rows={16}
            value={b.content}
            onChange={(e) => cambiar("content", e.target.value)}
          />
        </div>

        <aside className="editor-lateral" aria-label="Ajustes de la entrada">
          <div className="panel">
            <p>
              Estado:{" "}
              <span className={b.published ? "estado-chip estado-publicado" : "estado-chip estado-borrador"}>
                {b.published ? "Publicada" : "Borrador"}
              </span>
            </p>
            {b.published ? (
              <>
                <button type="button" className="btn btn-outline" disabled={!puedePublicar} onClick={() => void guardar({ published: false })}>
                  Despublicar
                </button>
                <p className="texto-suave chico">Está publicada: los cambios se ven en el sitio en cuanto se guardan.</p>
              </>
            ) : (
              <>
                <button type="button" className="btn btn-primary" disabled={!puedePublicar} onClick={() => void guardar({ published: true })}>
                  Publicar
                </button>
                {falta.length > 0 && <p className="texto-suave chico">Para publicar falta {falta[0]}.</p>}
              </>
            )}
            {b.published && slugPersistido && (
              <Link to={`/devblog/${slugPersistido}`} className="enlace">
                Ver en el sitio →
              </Link>
            )}
          </div>

          <div className="panel">
            <label htmlFor="slug">Dirección (slug)</label>
            <input
              id="slug"
              value={b.slug}
              disabled={!esNuevo}
              maxLength={120}
              onChange={(e) => {
                setSlugManual(true);
                cambiar("slug", e.target.value.toLowerCase());
              }}
              aria-describedby="slug-ayuda"
            />
            <p id="slug-ayuda" className="texto-suave chico">
              {esNuevo ? "Se arma sola con el título. No se podrá cambiar después." : "No se puede cambiar: es el enlace de la entrada."}
            </p>

            <label htmlFor="tags">Etiquetas</label>
            <input id="tags" placeholder="api, backend" value={b.tags} onChange={(e) => cambiar("tags", e.target.value)} />

            <label htmlFor="imagen">Imagen (enlace)</label>
            <input id="imagen" placeholder="https://…" maxLength={300} value={b.image} onChange={(e) => cambiar("image", e.target.value)} />

            <p className="texto-suave chico">Tiempo de lectura: {tiempoDeLectura(b.content)} (automático)</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
