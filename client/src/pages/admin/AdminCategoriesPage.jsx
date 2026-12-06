import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import axiosInstance from "../../api/axiosInstance";
import useFetch from "../../hooks/useFetch";
import CategoryForm from "../../components/admin/CategoryForm";

export default function AdminCategoriesPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [form, setForm] = useState({ open: false, category: null });
  const [actionError, setActionError] = useState("");

  const { data, loading, error } = useFetch(`/categories?_r=${refreshKey}`);
  const categories = data?.categories || [];

  const closeForm = () => setForm({ open: false, category: null });

  const handleSaved = () => {
    closeForm();
    setRefreshKey((prev) => prev + 1);
  };

  const handleDelete = async (category) => {
    if (!window.confirm(`Xóa loại món "${category.name}"?`)) return;
    setActionError("");
    try {
      await axiosInstance.delete(`/categories/${category._id}`);
      setRefreshKey((prev) => prev + 1);
    } catch (err) {
      setActionError(err.response?.data?.message || "Không thể xóa loại món");
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-green-800">Quản lý loại món</h1>
        {!form.open && (
          <button
            type="button"
            onClick={() => setForm({ open: true, category: null })}
            className="flex items-center gap-2 rounded-full bg-green-700 px-5 py-2 text-sm font-semibold text-white hover:bg-green-800"
          >
            <Plus size={16} aria-hidden="true" />
            Thêm loại món
          </button>
        )}
      </div>

      {form.open && (
        <CategoryForm
          key={form.category?._id || "new"}
          category={form.category}
          onSaved={handleSaved}
          onCancel={closeForm}
        />
      )}

      {actionError && (
        <p role="alert" className="mb-4 text-sm text-red-600">
          {actionError}
        </p>
      )}

      {loading && <p className="text-stone-500">Đang tải...</p>}

      {error && (
        <p role="alert" className="text-red-600">
          {error}
        </p>
      )}

      {!loading && !error && (
        <div className="overflow-x-auto rounded-2xl border border-green-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-green-50 text-green-900">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Tên loại món
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Mô tả
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {categories.map((category) => (
                <tr key={category._id}>
                  <td className="px-4 py-3 font-medium text-stone-800">
                    {category.name}
                  </td>
                  <td className="px-4 py-3 text-stone-600">
                    {category.description || "—"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setForm({ open: true, category })}
                        aria-label={`Sửa loại món ${category.name}`}
                        className="rounded-md p-2 text-stone-500 hover:bg-stone-100 hover:text-green-700"
                      >
                        <Pencil size={16} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(category)}
                        aria-label={`Xóa loại món ${category.name}`}
                        className="rounded-md p-2 text-stone-500 hover:bg-stone-100 hover:text-red-600"
                      >
                        <Trash2 size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
