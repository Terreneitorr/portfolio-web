import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { iniciarSesion } from "../../api/admin";
import { ApiError, mensajeHumano } from "../../api/client";

export function Login() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    setEnviando(true);
    setError("");
    try {
      await iniciarSesion(password);
      const destino = params.get("next");
      // Solo rutas internas del admin: evita redirecciones a sitios externos.
      navigate(destino && destino.startsWith("/admin") ? destino : "/admin", { replace: true });
    } catch (err) {
      setError(
        err instanceof ApiError && err.status === 401
          ? "La contraseña no es correcta. Inténtalo otra vez."
          : mensajeHumano(err),
      );
      setEnviando(false);
    }
  };

  return (
    <main className="login">
      <form className="tarjeta" onSubmit={enviar}>
        <h1>Administrar blog</h1>
        <p className="texto-suave">Escribe tu contraseña para continuar.</p>
        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          autoFocus
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          aria-describedby={error ? "login-error" : undefined}
          aria-invalid={error !== ""}
        />
        {error && (
          <p id="login-error" className="error-texto" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn btn-primary" disabled={enviando || password === ""}>
          {enviando ? "Entrando…" : "Entrar"}
        </button>
        <Link to="/" className="enlace">
          ← Volver al sitio
        </Link>
      </form>
    </main>
  );
}
