import { Link, useLocation } from "react-router-dom";

export default function PaymentFailure() {
  const { state } = useLocation();

  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#B91C1C" strokeWidth="2">
          <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
        </svg>
      </div>
      <h1 className="font-serif text-3xl text-stone-800 mb-3">Something went wrong</h1>
      <p className="text-stone-500 mb-8">
        {state?.message || "We couldn't place your order. Nothing was charged."}
      </p>
      <div className="flex gap-3 justify-center">
        <Link
          to="/checkout"
          className="bg-[#3F5138] text-white px-6 py-2.5 rounded-full hover:bg-[#334330] transition-colors"
        >
          Try again
        </Link>
        <Link
          to="/cart"
          className="border border-stone-300 text-stone-600 px-6 py-2.5 rounded-full hover:border-[#3F5138]"
        >
          Back to cart
        </Link>
      </div>
    </div>
  );
}
