import { create } from "zustand";
import { getProducts } from "../services/productService";

type ProductState = {
  products: any[];
  fetchProducts: (
    limit?: number,
    skip?: number,
    search?: string,
    category?: string
  ) => Promise<void>;
};

export const useProductStore =
  create<ProductState>((set) => ({
    products: [],
    fetchProducts: async (
      limit = 10,
      skip = 0,
      search = "",
      category = ""
    ) => {
      const data = await getProducts(
        limit,
        skip,
        search,
        category
      );

      set({ products: data.products });
    },
  }));