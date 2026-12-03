
import { useState, useEffect } from "react";
import type { Product } from "./services/productService";
import { getProducts } from "./services/productService";

import Navbar from "./components/navbar";
import ProductList from "./components/productList";

const categories = [
  "All Bags",
  "Handbags",
  "Tote Bags",
  "Shoulder Bags",
  "Backpacks",
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All Bags");

  const [cart, setCart] = useState<Product[]>([]);

  // Products from backend
  const [products, setProducts] = useState<Product[]>([]);

  // Loading state
  const [loading, setLoading] = useState(true);

  // Error state
  const [error, setError] = useState("");

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const data = await getProducts();

        setProducts(data);
        setError("");
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Category filtering
  const filteredProducts =
    selectedCategory === "All Bags"
      ? products
      : products.filter(
        (product) => product.category === selectedCategory
      );

  // Add to cart
  const handleAddToCart = (product: Product) => {
    setCart((previousCart) => [...previousCart, product]);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <Navbar cartCount={cart.length} />

      <main className="mx-auto max-w-7xl px-6 py-12 md:px-12">

        <div className="mb-10">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-stone-500">
            Designed for everyday elegance
          </p>

          <h2 className="text-3xl font-medium tracking-tight text-stone-900 md:text-5xl">
            Explore Our Collection
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-6 text-stone-500">
            Discover thoughtfully designed bags that bring together
            timeless style and everyday functionality.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-3 border-b border-stone-200 pb-5">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-xs transition ${selectedCategory === category
                ? "bg-stone-900 text-white"
                : "bg-transparent text-stone-600 hover:bg-stone-200"
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <p className="py-10 text-center text-stone-500">
            Loading products...
          </p>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="py-10 text-center text-red-500">
            {error}
          </p>
        )}

        {/* Products */}
        {!loading && !error && (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-stone-500">
                {filteredProducts.length} Products
              </p>

              <p className="text-xs text-stone-500">
                Our Collection
              </p>
            </div>

            <ProductList
              products={filteredProducts}
              onAddToCart={handleAddToCart}
            />
          </>
        )}

      </main>
    </div>
  );
}

export default App;
