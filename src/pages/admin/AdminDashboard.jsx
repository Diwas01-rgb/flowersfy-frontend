import { useEffect, useState } from "react";
import { api } from "../../api.js";
import AdminLayout from "./AdminLayout.jsx";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.adminStats().then(setStats).catch((err) => setError(err.message));
  }, []);

  const cards = stats
    ? [
        { label: "Products", value: stats.total_products ?? stats.products ?? "—" },
        { label: "Orders", value: stats.total_orders ?? stats.orders ?? "—" },
        { label: "Users", value: stats.total_users ?? stats.users ?? "—" },
        {
          label: "Revenue",
          value:
            stats.total_revenue != null
              ? `$${Number(stats.total_revenue).toFixed(2)}`
              : "—",
        },
      ]
    : [];

  return (
    <AdminLayout title="Overview">
      {error && <p className="text-red-600">{error}</p>}
      {!stats && !error && <p className="text-stone-500">Loading stats…</p>}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div key={card.label} className="bg-white border border-stone-200 rounded-2xl p-5">
            <p className="text-sm text-stone-500 mb-1">{card.label}</p>
            <p className="font-serif text-2xl text-[#3F5138]">{card.value}</p>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
