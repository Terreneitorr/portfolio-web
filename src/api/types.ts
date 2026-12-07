/** Formas del JSON del contrato (ver README de la API). */
export interface PostSummary {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  image: string | null;
  published: boolean;
  date: string;
  readingTime: string;
  created_at: string;
  updated_at: string;
}

export interface Post extends PostSummary {
  content: string;
}

/** Campos editables (lo que acepta POST/PUT). El slug solo se envía al crear. */
export interface PostInput {
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  image: string | null;
  published: boolean;
  readingTime: string;
}

export interface PostList {
  data: PostSummary[];
  total: number;
}
