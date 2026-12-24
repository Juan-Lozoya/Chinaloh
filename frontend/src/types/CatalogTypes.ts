export interface CatalogItem {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
}

export interface Category {
  id: number;
  name: string;
  items: CatalogItem[];
}

export interface Catalog {
  movies: Category[];
  tv: Category[];
}
