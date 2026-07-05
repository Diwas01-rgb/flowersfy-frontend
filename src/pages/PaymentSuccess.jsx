import { Link, useLocation } from "react-router-dom";

export default function PaymentSuccess() {
  const { state } = useLocation();

  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      <div className="w-14 h-14 rounded-full bg-[#3F5138]/10 flex items-center justify-center mx-auto mb-6">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3F5138" strokeWidth="2">
          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h1 className="font-serif text-3xl text-[#3F5138] mb-3">Order placed</h1>
      <p className="text-stone-500 mb-1">Thank you — your flowers are on their way.</p>
      {state?.orderId && (
        <p className="text-stone-400 text-sm mb-8">Order reference: {state.orderId}</p>
      )}
      <div className="flex gap-3 justify-center mt-8">
        <Link
          to="/dashboard"
          className="bg-[#3F5138] text-white px-6 py-2.5 rounded-full hover:bg-[#334330] transition-colors"
        >
          View my orders
        </Link>
        <Link
          to="/"
          className="border border-stone-300 text-stone-600 px-6 py-2.5 rounded-full hover:border-[#3F5138]"
        >
          Keep shopping
        </Link>
      </div>
    </div>
  );
}
