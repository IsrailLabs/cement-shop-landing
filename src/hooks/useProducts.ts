
import { useEffect, useState } from "react";

import productsData from "../data/products.json";
import categoriesData from "../data/categories.json";

import type { Product, Category } from "../types/product";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setProducts(productsData as Product[]);
      setCategories(categoriesData as Category[]);
    } catch {
      setError("Unable to load store data");
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    products,
    categories,
    loading,
    error
  };
}
