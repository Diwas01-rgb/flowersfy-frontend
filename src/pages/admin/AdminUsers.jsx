import { useEffect, useState } from "react";
import { api } from "../../api.js";
import AdminLayout from "./AdminLayout.jsx";

const ROLES = ["user", "admin"];

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function load() {
    setLoading(true);
    api
      .adminListUsers()
      .then(setUsers)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleRoleChange(id, role) {
    try {
      await api.adminUpdateUserRole(id, role);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <AdminLayout title="Users">
      {error && <p className="text-red-600 mb-4">{error}</p>}

      {loading && <p className="text-stone-500">Loading users…</p>}

      {!loading && (
        <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 text-stone-500 text-left">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-4 py-3 text-stone-800">{u.name || "—"}</td>
                  <td className="px-4 py-3 text-stone-500">{u.email}</td>
                  <td className="px-4 py-3">
                    <select
                      value={u.role || "user"}
                      onChange={(e) => handleRoleChange(u.id, e.target.value)}
                      className="border border-stone-300 rounded-lg px-3 py-1.5 capitalize"
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && (
            <p className="text-stone-500 text-center py-8">No users found.</p>
          )}
        </div>
      )}
    </AdminLayout>
  );
}
