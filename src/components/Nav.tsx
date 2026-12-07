import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { profile } from "../content/profile";

const ENLACES = [
  { to: "/#sobre-mi", label: "Sobre mí" },
  { to: "/#habilidades", label: "Habilidades" },
  { to: "/#proyectos", label: "Proyectos" },
  { to: "/devblog", label: "DevBlog" },
  { to: "/feed", label: "Feed" },
];

export function Nav() {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="nav-logo" aria-label="Inicio" onClick={cerrar}>
          {profile.initials.slice(0, 1)}
        </Link>
        <nav className="nav-links" aria-label="Principal">
          {ENLACES.map((e) => (
            <NavLink key={e.to} to={e.to} className="nav-link">
              {e.label}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          className="nav-toggle"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          onClick={() => setAbierto((v) => !v)}
        >
          {abierto ? "✕" : "☰"}
        </button>
      </div>
      {abierto && (
        <nav className="container nav-movil" aria-label="Principal (móvil)">
          {ENLACES.map((e) => (
            <Link key={e.to} to={e.to} onClick={cerrar}>
              {e.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
