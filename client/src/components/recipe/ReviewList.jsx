import { useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import StarRating from "./StarRating";
import Pagination from "../common/Pagination";

export default function ReviewList({
  reviews,
  pagination,
  onPageChange,
  isAdmin,
  onChanged,
}) {
  const [hidingId, setHidingId] = useState(null);
  const [error, setError] = useState("");

  const handleHide = async (recipeId, reviewId) => {
    const confirmed = window.confirm("Ẩn bình luận này khỏi công khai?");
    if (!confirmed) return;

    try {
      setError("");
      setHidingId(reviewId);
      await axiosInstance.patch(
        `/recipes/${recipeId}/reviews/${reviewId}/hide`,
      );
      onChanged();
    } catch (err) {
      setError(err.response?.data?.message || "Không ẩn được bình luận");
    } finally {
      setHidingId(null);
    }
  };

  if (reviews.length === 0) {
    return <p className="text-sm text-stone-500">Chưa có đánh giá nào</p>;
  }

  return (
    <div className="space-y-3">
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <ul className="space-y-3">
        {reviews.map((review) => (
          <li
            key={review._id}
            className="rounded-md border border-stone-200 p-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-stone-800">
                  {review.user?.name}
                </span>
                <StarRating value={review.rating} size={14} />
              </div>

              {isAdmin && (
                <button
                  type="button"
                  disabled={hidingId === review._id}
                  onClick={() => handleHide(review.recipe, review._id)}
                  className="text-xs font-medium text-red-600 hover:underline disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Ẩn
                </button>
              )}
            </div>
            {review.comment && (
              <p className="mt-1 text-sm text-stone-600">{review.comment}</p>
            )}
          </li>
        ))}
      </ul>

      <Pagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
}
