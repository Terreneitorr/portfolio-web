import { request } from "./client";
import type { Post, PostInput, PostList, PostSummary } from "./types";

const BASE = "/api/v1/admin";
const ruta = (slug: string) => `${BASE}/posts/${encodeURIComponent(slug)}`;

export const iniciarSesion = (password: string) =>
  request<{ ok: true }>(`${BASE}/login`, { method: "POST", body: JSON.stringify({ password }) });

export const cerrarSesion = () => request<{ ok: true }>(`${BASE}/logout`, { method: "POST" });

/** Incluye borradores. También sirve para saber si hay sesión: responde 401 si no. */
export const listarTodos = async (): Promise<PostSummary[]> =>
  (await request<PostList>(`${BASE}/posts`)).data;

export const obtener = (slug: string) => request<Post>(ruta(slug));

export const crear = (slug: string, datos: PostInput) =>
  request<{ ok: true; slug: string }>(`${BASE}/posts`, {
    method: "POST",
    body: JSON.stringify({ slug, ...datos }),
  });

export const editar = (slug: string, datos: PostInput) =>
  request<{ ok: true }>(ruta(slug), { method: "PUT", body: JSON.stringify(datos) });

export const eliminar = (slug: string) => request<{ ok: true }>(ruta(slug), { method: "DELETE" });
