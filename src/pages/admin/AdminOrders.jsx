import { useEffect, useState } from "react";
import { api } from "../../api.js";
import AdminLayout from "./AdminLayout.jsx";

const STATUSES = ["pending", "processing", "shipped", "delivered", "cancelled"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function load() {
    setLoading(true);
    api
      .adminListOrders(statusFilter)
      .then(setOrders)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(load, [statusFilter]);

  async function handleStatusChange(id, status) {
    try {
      await api.adminUpdateOrderStatus(id, status);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <AdminLayout title="Orders">
      {error && <p className="text-red-600 mb-4">{error}</p>}

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setStatusFilter("")}
          className={`px-3 py-1.5 rounded-full text-sm border ${
            statusFilter === ""
              ? "bg-[#3F5138] text-white border-[#3F5138]"
              : "border-stone-300 text-stone-600"
          }`}
        >
          All
        </button>
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 rounded-full text-sm border capitalize ${
              statusFilter === s
                ? "bg-[#3F5138] text-white border-[#3F5138]"
                : "border-stone-300 text-stone-600"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {loading && <p className="text-stone-500">Loading orders…</p>}

      {!loading && (
        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white border border-stone-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3"
            >
              <div>
                <p className="font-medium text-stone-800">Order #{order.id}</p>
                <p className="text-sm text-stone-500">
                  {order.customer?.name || order.customer_name || "Customer"} ·{" "}
                  {order.created_at ? new Date(order.created_at).toLocaleDateString() : ""}
                </p>
              </div>
              <p className="text-stone-800 font-semibold">
                {order.total != null ? `$${Number(order.total).toFixed(2)}` : ""}
              </p>
              <select
                value={order.status || "pending"}
                onChange={(e) => handleStatusChange(order.id, e.target.value)}
                className="border border-stone-300 rounded-lg px-3 py-1.5 text-sm capitalize"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          ))}
          {orders.length === 0 && (
            <p className="text-stone-500 text-center py-8">No orders found.</p>
          )}
        </div>
      )}
    </AdminLayout>
  );
}
