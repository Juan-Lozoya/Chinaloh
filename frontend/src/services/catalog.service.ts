import { api } from "./api";
import type { Catalog } from "@/types/CatalogTypes";

export const getCatalog = async (): Promise<Catalog> =>
  (await api.get("/catalog")).data.data;
