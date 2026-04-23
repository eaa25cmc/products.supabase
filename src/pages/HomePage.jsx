import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const URL = import.meta.env.VITE_SUPABASE_URL;
  const APIKEY = import.meta.env.VITE_SUPABASE_APIKEY;

  useEffect(() => {
    async function getProducts() {
      try {
        const response = await fetch(URL, {
          method: "GET",
          headers: {
            apikey: APIKEY,
            "Content-Type": "application/json",
          },
        });

        const data = await response.json();

        console.log("API data:", data);

        setProducts(data);
      } catch (error) {
        console.error("Fejl:", error);
      }
    }

    getProducts();
  }, [URL, APIKEY]);

  return (
    <main className="app">
      <h1 className="page-title">All Products</h1>
      <section className="product-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </main>
  );
}
