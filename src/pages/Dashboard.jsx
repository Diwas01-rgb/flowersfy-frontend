import { useEffect, useState } from "react";
import { api } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

const STATUS_STYLES = {
  pending: "bg-amber-100 text-amber-700",
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-indigo-100 text-indigo-700",
  delivered: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-red-100 text-red-700",
};

export default function Dashboard() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .myOrders()
      .then(setOrders)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-serif text-3xl text-[#3F5138] mb-1">My orders</h1>
      <p className="text-stone-500 mb-8">
        Signed in as {user?.name || user?.email}
      </p>

      {loading && <p className="text-stone-500">Loading orders…</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && orders.length === 0 && (
        <p className="text-stone-500">You haven't placed any orders yet.</p>
      )}

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="border border-stone-200 rounded-2xl p-5 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <p className="font-medium text-stone-800">Order #{order.id}</p>
              <span
                className={`text-xs px-3 py-1 rounded-full capitalize ${
                  STATUS_STYLES[order.status] || "bg-stone-100 text-stone-600"
                }`}
              >
                {order.status || "pending"}
              </span>
            </div>
            {order.items?.length > 0 && (
              <ul className="text-sm text-stone-600 space-y-1 mb-3">
                {order.items.map((item, idx) => (
                  <li key={idx} className="flex justify-between">
                    <span>
                      {item.name || item.product_name} × {item.quantity}
                    </span>
                    {item.price != null && <span>${Number(item.price).toFixed(2)}</span>}
                  </li>
                ))}
              </ul>
            )}
            <div className="flex justify-between text-sm text-stone-500 pt-2 border-t border-stone-100">
              <span>{order.created_at ? new Date(order.created_at).toLocaleDateString() : ""}</span>
              {order.total != null && (
                <span className="font-semibold text-stone-800">
                  ${Number(order.total).toFixed(2)}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
