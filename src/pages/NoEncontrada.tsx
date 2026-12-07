import { Link } from "react-router-dom";
import { Vacio } from "../components/Estados";

export function NoEncontrada() {
  return (
    <div className="container seccion">
      <Vacio
        titulo="No encontramos esa página"
        texto="El enlace puede estar mal escrito o la página ya no existe."
        accion={<Link to="/" className="btn btn-primary">Ir al inicio</Link>}
      />
    </div>
  );
}
