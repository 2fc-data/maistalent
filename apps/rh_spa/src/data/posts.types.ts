/** Tipos do blog — fonte: WP REST API ou fallback estático (posts.json). */

export interface PostCategory {
  id: number;
  slug: string;
  name: string;
}

export interface PostSummary {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  coverUrl?: string;
  categories: string[];
}

export interface PostFull extends PostSummary {
  content: string;
}
