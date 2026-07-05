import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Cart() {
  const { items, updateQuantity, removeItem, totalPrice } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl text-[#3F5138] mb-3">Your cart is empty</h1>
        <p className="text-stone-500 mb-6">Find something in bloom for today.</p>
        <Link
          to="/"
          className="inline-block bg-[#3F5138] text-white px-6 py-2.5 rounded-full hover:bg-[#334330] transition-colors"
        >
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-serif text-3xl text-[#3F5138] mb-8">Your cart</h1>

      <div className="divide-y divide-stone-200 border-y border-stone-200">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-4 py-4">
            <div className="w-20 h-20 bg-stone-100 rounded-xl overflow-hidden shrink-0">
              {item.image && (
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              )}
            </div>
            <div className="flex-1">
              <p className="font-medium text-stone-800">{item.name}</p>
              <p className="text-sm text-stone-500">${item.price.toFixed(2)} each</p>
            </div>
            <div className="flex items-center border border-stone-300 rounded-full">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="w-8 h-8 flex items-center justify-center text-stone-600"
              >
                −
              </button>
              <span className="w-8 text-center">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="w-8 h-8 flex items-center justify-center text-stone-600"
              >
                +
              </button>
            </div>
            <p className="w-20 text-right font-semibold text-stone-800">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
            <button
              onClick={() => removeItem(item.id)}
              className="text-stone-400 hover:text-red-500 text-sm"
              aria-label="Remove item"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-end mt-8">
        <div className="w-full sm:w-72">
          <div className="flex justify-between text-stone-600 mb-2">
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <p className="text-xs text-stone-400 mb-4">Delivery calculated at checkout.</p>
          <button
            onClick={() => navigate("/checkout")}
            className="w-full bg-[#3F5138] text-white py-3 rounded-full hover:bg-[#334330] transition-colors"
          >
            Proceed to checkout
          </button>
        </div>
      </div>
    </div>
  );
}
