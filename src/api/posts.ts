import { request } from "./client";
import type { Post, PostList, PostSummary } from "./types";

/** Lectura pública: solo entradas publicadas, sin sesión. */
export const listarPublicados = async (): Promise<PostSummary[]> =>
  (await request<PostList>("/api/v1/posts")).data;

export const obtenerPublicado = (slug: string) =>
  request<Post>(`/api/v1/posts/${encodeURIComponent(slug)}`);
