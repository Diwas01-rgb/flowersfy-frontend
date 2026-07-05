import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { api } from "../api.js";
import { useCart } from "../context/CartContext.jsx";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setLoading(true);
    api
      .getProduct(id)
      .then(setProduct)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="max-w-4xl mx-auto px-4 py-16 text-stone-500">Loading…</p>;

  if (error || !product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <p className="text-red-600 mb-4">{error || "Product not found."}</p>
        <Link to="/" className="text-[#3F5138] underline">
          Back to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/" className="text-sm text-stone-500 hover:text-[#3F5138]">
        ← Back to shop
      </Link>
      <div className="grid md:grid-cols-2 gap-10 mt-6">
        <div className="aspect-square bg-stone-100 rounded-2xl overflow-hidden">
          {(product.image || product.image_url) && (
            <img
              src={product.image || product.image_url}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          )}
        </div>
        <div>
          <h1 className="font-serif text-3xl text-[#3F5138] mb-2">{product.name}</h1>
          <p className="text-2xl text-stone-800 font-semibold mb-4">
            ${Number(product.price).toFixed(2)}
          </p>
          {product.description && (
            <p className="text-stone-600 leading-relaxed mb-6">{product.description}</p>
          )}

          <div className="flex items-center gap-3 mb-6">
            <label className="text-sm text-stone-500">Quantity</label>
            <div className="flex items-center border border-stone-300 rounded-full">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 flex items-center justify-center text-stone-600"
              >
                −
              </button>
              <span className="w-8 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-8 h-8 flex items-center justify-center text-stone-600"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => {
                addItem(product, quantity);
                setAdded(true);
                setTimeout(() => setAdded(false), 1500);
              }}
              className="bg-[#3F5138] text-white px-6 py-2.5 rounded-full hover:bg-[#334330] transition-colors"
            >
              {added ? "Added ✓" : "Add to cart"}
            </button>
            <button
              onClick={() => {
                addItem(product, quantity);
                navigate("/cart");
              }}
              className="border border-[#3F5138] text-[#3F5138] px-6 py-2.5 rounded-full hover:bg-[#3F5138] hover:text-white transition-colors"
            >
              Buy now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
