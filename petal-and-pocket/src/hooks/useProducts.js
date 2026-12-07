import { useEffect, useState } from "react";

const API = "https://fakestoreapi.com";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadStore() {
      setLoading(true);
      setError("");
      try {
        const [productResponse, categoryResponse] = await Promise.all([
          fetch(`${API}/products`, { signal: controller.signal }),
          fetch(`${API}/products/categories`, { signal: controller.signal })
        ]);
        if (!productResponse.ok || !categoryResponse.ok) throw new Error("The store couldn't load right now.");
        const [productData, categoryData] = await Promise.all([
          productResponse.json(), categoryResponse.json()
        ]);
        setProducts(productData);
        setCategories(categoryData);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message || "Something went wrong. Please try again.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadStore();
    return () => controller.abort();
  }, []);

  return { products, categories, loading, error };
}

export async function fetchProductById(id, signal) {
  const response = await fetch(`${API}/products/${id}`, { signal });
  if (!response.ok) throw new Error("We couldn't find that product.");
  return response.json();
}