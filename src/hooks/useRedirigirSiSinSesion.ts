import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ApiError } from "../api/client";

/** Si la API responde 401, lleva al login y, al entrar, regresa a donde estaba la persona. */
export function useRedirigirSiSinSesion(error: unknown) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  useEffect(() => {
    if (error instanceof ApiError && error.status === 401) {
      navigate(`/admin/login?next=${encodeURIComponent(pathname)}`, { replace: true });
    }
  }, [error, navigate, pathname]);
}
