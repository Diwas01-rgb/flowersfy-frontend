import { useEffect, useState } from "react";
import { api } from "../../api.js";
import AdminLayout from "./AdminLayout.jsx";

const EMPTY_FORM = { name: "", price: "", category: "", image: "", description: "" };

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [showForm, setShowForm] = useState(false);

  function load() {
    setLoading(true);
    api
      .adminListProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  function startCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  }

  function startEdit(product) {
    setEditingId(product.id);
    setForm({
      name: product.name || "",
      price: product.price ?? "",
      category: product.category || "",
      image: product.image || product.image_url || "",
      description: product.description || "",
    });
    setShowForm(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const payload = { ...form, price: parseFloat(form.price) };
    try {
      if (editingId) {
        await api.adminUpdateProduct(editingId, payload);
      } else {
        await api.adminCreateProduct(payload);
      }
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this product?")) return;
    try {
      await api.adminDeleteProduct(id);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <AdminLayout title="Products">
      {error && <p className="text-red-600 mb-4">{error}</p>}

      <div className="flex justify-end mb-4">
        <button
          onClick={startCreate}
          className="bg-[#3F5138] text-white px-4 py-2 rounded-full text-sm hover:bg-[#334330] transition-colors"
        >
          + Add product
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-stone-200 rounded-2xl p-5 mb-6 grid sm:grid-cols-2 gap-4"
        >
          <div>
            <label className="block text-sm text-stone-600 mb-1">Name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full border border-stone-300 rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm text-stone-600 mb-1">Price</label>
            <input
              required
              type="number"
              step="0.01"
              value={form.price}
              onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
              className="w-full border border-stone-300 rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm text-stone-600 mb-1">Category</label>
            <input
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              className="w-full border border-stone-300 rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm text-stone-600 mb-1">Image URL</label>
            <input
              value={form.image}
              onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
              className="w-full border border-stone-300 rounded-lg px-3 py-2"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm text-stone-600 mb-1">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              className="w-full border border-stone-300 rounded-lg px-3 py-2"
              rows={3}
            />
          </div>
          <div className="sm:col-span-2 flex gap-3">
            <button
              type="submit"
              className="bg-[#3F5138] text-white px-5 py-2 rounded-full text-sm hover:bg-[#334330]"
            >
              {editingId ? "Save changes" : "Create product"}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-stone-500 text-sm px-5 py-2"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading && <p className="text-stone-500">Loading products…</p>}

      {!loading && (
        <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 text-stone-500 text-left">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3 text-stone-800">{p.name}</td>
                  <td className="px-4 py-3 text-stone-500">{p.category || "—"}</td>
                  <td className="px-4 py-3 text-stone-800">${Number(p.price).toFixed(2)}</td>
                  <td className="px-4 py-3 text-right space-x-3">
                    <button
                      onClick={() => startEdit(p)}
                      className="text-[#3F5138] hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="text-red-500 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && (
            <p className="text-stone-500 text-center py-8">No products yet.</p>
          )}
        </div>
      )}
    </AdminLayout>
  );
}
