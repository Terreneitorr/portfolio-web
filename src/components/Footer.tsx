import { Link } from "react-router-dom";
import { profile } from "../content/profile";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <ul className="footer-links">
          {profile.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <Link to="/admin">Administrar</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
