import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../api.js";

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    address: "",
    city: "",
    postalCode: "",
    phone: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const payload = {
        customer: form,
        items: items.map((i) => ({ product_id: i.id, quantity: i.quantity })),
        total: totalPrice,
      };
      const order = await api.createOrder(payload);
      clearCart();
      navigate("/payment/success", { state: { orderId: order.id } });
    } catch (err) {
      setError(err.message);
      navigate("/payment/failure", { state: { message: err.message } });
    } finally {
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center text-stone-500">
        Your cart is empty — add something before checking out.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-2 gap-10">
      <form onSubmit={handleSubmit} className="space-y-4">
        <h1 className="font-serif text-3xl text-[#3F5138] mb-4">Delivery details</h1>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        {[
          { name: "name", label: "Full name", type: "text" },
          { name: "email", label: "Email", type: "email" },
          { name: "phone", label: "Phone", type: "tel" },
          { name: "address", label: "Address", type: "text" },
          { name: "city", label: "City", type: "text" },
          { name: "postalCode", label: "Postal code", type: "text" },
        ].map((field) => (
          <div key={field.name}>
            <label className="block text-sm text-stone-600 mb-1">{field.label}</label>
            <input
              required
              type={field.type}
              name={field.name}
              value={form[field.name]}
              onChange={handleChange}
              className="w-full border border-stone-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#3F5138]/40"
            />
          </div>
        ))}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-[#3F5138] text-white py-3 rounded-full hover:bg-[#334330] transition-colors disabled:opacity-60"
        >
          {submitting ? "Placing order…" : `Place order · $${totalPrice.toFixed(2)}`}
        </button>
      </form>

      <div>
        <h2 className="font-serif text-xl text-[#3F5138] mb-4">Order summary</h2>
        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between py-3 text-sm">
              <span className="text-stone-700">
                {item.name} × {item.quantity}
              </span>
              <span className="text-stone-800 font-medium">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
        <div className="flex justify-between pt-4 font-semibold text-stone-800">
          <span>Total</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
