import { useState } from "react";
import axiosInstance from "../../api/axiosInstance";

export default function CategoryForm({ category, onSaved, onCancel }) {
  const [name, setName] = useState(category?.name || "");
  const [description, setDescription] = useState(category?.description || "");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      next.name = "Tên loại món phải có ít nhất 2 ký tự";
    } else if (trimmedName.length > 50) {
      next.name = "Tên loại món tối đa 50 ký tự";
    }
    if (description.trim().length > 200) {
      next.description = "Mô tả tối đa 200 ký tự";
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setServerError("");
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const payload = { name: name.trim(), description: description.trim() };
      if (category) {
        await axiosInstance.put(`/categories/${category._id}`, payload);
      } else {
        await axiosInstance.post("/categories", payload);
      }
      onSaved();
    } catch (error) {
      setServerError(
        error.response?.data?.message || "Có lỗi xảy ra, vui lòng thử lại",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mb-6 space-y-4 rounded-2xl border border-green-200 bg-amber-50 p-4"
    >
      <h2 className="font-semibold text-green-800">
        {category ? "Sửa loại món" : "Thêm loại món mới"}
      </h2>

      <div>
        <label
          htmlFor="category-name"
          className="mb-1 block text-sm text-stone-700"
        >
          Tên loại món
        </label>
        <input
          id="category-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
        />
        {errors.name && (
          <p role="alert" className="mt-1 text-sm text-red-600">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="category-description"
          className="mb-1 block text-sm text-stone-700"
        >
          Mô tả (không bắt buộc)
        </label>
        <textarea
          id="category-description"
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
        />
        {errors.description && (
          <p role="alert" className="mt-1 text-sm text-red-600">
            {errors.description}
          </p>
        )}
      </div>

      {serverError && (
        <p role="alert" className="text-sm text-red-600">
          {serverError}
        </p>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-green-700 px-5 py-2 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-60"
        >
          {submitting ? "Đang lưu..." : "Lưu"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full px-5 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100"
        >
          Hủy
        </button>
      </div>
    </form>
  );
}
