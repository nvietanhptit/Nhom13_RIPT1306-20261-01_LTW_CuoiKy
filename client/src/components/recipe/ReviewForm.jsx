import { useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import StarRating from "./StarRating";

export default function ReviewForm({
  recipeId,
  existingReview,
  onSaved,
  onDeleted,
}) {
  const [rating, setRating] = useState(existingReview?.rating || 0);
  const [comment, setComment] = useState(existingReview?.comment || "");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const isEditing = Boolean(existingReview);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (rating < 1) {
      setError("Vui lòng chọn số sao đánh giá");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      const payload = { rating, comment };
      if (isEditing) {
        await axiosInstance.put(`/recipes/${recipeId}/reviews/me`, payload);
      } else {
        await axiosInstance.post(`/recipes/${recipeId}/reviews`, payload);
      }
      onSaved();
    } catch (err) {
      setError(err.response?.data?.message || "Không gửi được đánh giá");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm("Xóa đánh giá của bạn?");
    if (!confirmed) return;

    try {
      setDeleting(true);
      setError("");
      await axiosInstance.delete(`/recipes/${recipeId}/reviews/me`);
      onDeleted();
    } catch (err) {
      setError(err.response?.data?.message || "Không xóa được đánh giá");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-md border border-stone-200 p-4"
    >
      <p className="text-sm font-medium text-stone-700">
        {isEditing ? "Đánh giá của bạn" : "Viết đánh giá"}
      </p>

      <StarRating value={rating} onChange={setRating} />

      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        rows={3}
        maxLength={500}
        placeholder="Chia sẻ cảm nhận của bạn (không bắt buộc)"
        className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
      />

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-md bg-green-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Đang gửi..." : isEditing ? "Cập nhật" : "Gửi đánh giá"}
        </button>
        {isEditing && (
          <button
            type="button"
            disabled={deleting}
            onClick={handleDelete}
            className="rounded-md border border-red-300 px-4 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {deleting ? "Đang xóa..." : "Xóa đánh giá"}
          </button>
        )}
      </div>
    </form>
  );
}
