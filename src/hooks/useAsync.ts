import { useCallback, useEffect, useRef, useState } from "react";

interface Resultado<T> {
  token: string;
  data?: T;
  error?: unknown;
}

/** Ejecuta una carga y expone sus tres estados (cargando / error / datos) más `reload`.
 *  `clave` identifica la petición: al cambiar, se vuelve a cargar y se vuelve a "cargando". */
export function useAsync<T>(cargar: () => Promise<T>, clave: string) {
  const [intento, setIntento] = useState(0);
  const token = `${clave}#${intento}`;
  const [resultado, setResultado] = useState<Resultado<T> | null>(null);
  const cargarRef = useRef(cargar);

  useEffect(() => {
    cargarRef.current = cargar;
  });

  useEffect(() => {
    let vigente = true;
    cargarRef.current().then(
      (data) => vigente && setResultado({ token, data }),
      (error: unknown) => vigente && setResultado({ token, error }),
    );
    return () => {
      vigente = false;
    };
  }, [token]);

  const reload = useCallback(() => setIntento((n) => n + 1), []);
  const listo = resultado?.token === token;
  return {
    loading: !listo,
    data: listo ? resultado.data : undefined,
    error: listo ? resultado.error : undefined,
    reload,
  };
}
