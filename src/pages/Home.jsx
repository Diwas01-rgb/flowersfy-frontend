import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import { useCart } from "../context/CartContext.jsx";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addItem } = useCart();

  useEffect(() => {
    api.getCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    setError("");
    api
      .getProducts(activeCategory)
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [activeCategory]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <section className="mb-12">
        <p className="text-[#C97B84] text-sm tracking-[0.2em] uppercase mb-2">
          Cut fresh, this morning
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#3F5138] max-w-xl leading-tight">
          Flowers for whatever today is asking for.
        </h1>
      </section>

      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setActiveCategory("")}
          className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
            activeCategory === ""
              ? "bg-[#3F5138] text-white border-[#3F5138]"
              : "border-stone-300 text-stone-600 hover:border-[#3F5138]"
          }`}
        >
          All
        </button>
        {categories.map((cat) => {
          const value = cat.name || cat;
          return (
            <button
              key={value}
              onClick={() => setActiveCategory(value)}
              className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
                activeCategory === value
                  ? "bg-[#3F5138] text-white border-[#3F5138]"
                  : "border-stone-300 text-stone-600 hover:border-[#3F5138]"
              }`}
            >
              {value}
            </button>
          );
        })}
      </div>

      {loading && <p className="text-stone-500">Loading products…</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && products.length === 0 && (
        <p className="text-stone-500">No products found in this category yet.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="group bg-white rounded-2xl border border-stone-200 overflow-hidden hover:shadow-lg transition-shadow"
          >
            <Link to={`/product/${product.id}`}>
              <div className="aspect-square bg-stone-100 overflow-hidden">
                {(product.image || product.image_url) && (
                  <img
                    src={product.image || product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}
              </div>
            </Link>
            <div className="p-4">
              <Link to={`/product/${product.id}`}>
                <h3 className="font-serif text-lg text-stone-800 mb-1">{product.name}</h3>
              </Link>
              <div className="flex items-center justify-between mt-3">
                <span className="text-[#3F5138] font-semibold">
                  ${Number(product.price).toFixed(2)}
                </span>
                <button
                  onClick={() => addItem(product, 1)}
                  className="text-sm bg-[#3F5138] text-white px-3 py-1.5 rounded-full hover:bg-[#334330] transition-colors"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
