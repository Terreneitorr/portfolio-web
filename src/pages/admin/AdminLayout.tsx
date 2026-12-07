import { Link, Outlet, useNavigate } from "react-router-dom";
import { cerrarSesion, listarTodos } from "../../api/admin";
import { mensajeHumano } from "../../api/client";
import { Cargando, ErrorCaja } from "../../components/Estados";
import { useAsync } from "../../hooks/useAsync";
import { useRedirigirSiSinSesion } from "../../hooks/useRedirigirSiSinSesion";

export function AdminLayout() {
  const navigate = useNavigate();
  // Comprueba la sesión ANTES de mostrar el editor: así nadie escribe una entrada para
  // descubrir al guardar que su sesión había caducado.
  const sesion = useAsync(listarTodos, "sesion");
  useRedirigirSiSinSesion(sesion.error);
  const salir = async () => {
    try {
      await cerrarSesion();
    } finally {
      navigate("/admin/login", { replace: true });
    }
  };

  return (
    <>
      <header className="admin-barra">
        <div className="container admin-barra-inner">
          <Link to="/admin" className="admin-titulo">
            Administrar blog
          </Link>
          <nav aria-label="Administración" className="fila">
            <Link to="/" className="enlace">
              Ver sitio
            </Link>
            <button type="button" className="btn btn-outline btn-chico" onClick={salir}>
              Cerrar sesión
            </button>
          </nav>
        </div>
      </header>
      <main className="container seccion">
        {sesion.loading && <Cargando texto="Verificando tu sesión…" />}
        {sesion.error !== undefined && <ErrorCaja mensaje={mensajeHumano(sesion.error)} onReintentar={sesion.reload} />}
        {sesion.data && <Outlet />}
      </main>
    </>
  );
}
