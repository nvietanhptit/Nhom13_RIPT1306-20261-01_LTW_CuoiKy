import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Clock, Star, Users } from "lucide-react";
import useFetch from "../hooks/useFetch";
import useAuth from "../hooks/useAuth";
import { DIFFICULTY_LABELS } from "../utils/constants";
import { resolveImageUrl } from "../utils/resolveImageUrl";
import ReviewForm from "../components/recipe/ReviewForm";
import ReviewList from "../components/recipe/ReviewList";
import { Heart } from "lucide-react";
import useFavorite from "../hooks/useFavorite";
import AddToMealPlan from "../components/mealplan/AddToMealPlan";

export default function RecipeDetailPage() {
  const { id } = useParams();
  const { user, loading: authLoading } = useAuth();
  const {
    isFavorite,
    toggling,
    error: favoriteError,
    toggle,
  } = useFavorite(id);

  const [reviewPage, setReviewPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);

  const { data, loading, error } = useFetch(`/recipes/${id}?_r=${refreshKey}`);
  const recipe = data?.recipe;

  const { data: reviewData, loading: reviewsLoading } = useFetch(
    `/recipes/${id}/reviews?page=${reviewPage}&limit=5&_r=${refreshKey}`,
  );

  const { data: myReviewData } = useFetch(
    user ? `/recipes/${id}/reviews/me?_r=${refreshKey}` : null,
  );

  const handleReviewChanged = () => {
    setRefreshKey((prev) => prev + 1);
    setReviewPage(1);
  };

  if (loading) {
    return <p className="py-12 text-center text-stone-500">Đang tải...</p>;
  }

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <p role="alert" className="text-red-600">
          {error}
        </p>
        <Link
          to={{ pathname: "/", hash: "#explore" }}
          className="mt-4 inline-block text-sm font-medium text-green-700 hover:underline"
        >
          Quay lại danh sách công thức
        </Link>
      </div>
    );
  }

  const steps = recipe.steps.slice().sort((a, b) => a.order - b.order);

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <div className="aspect-video w-full overflow-hidden rounded-lg bg-stone-100">
        {recipe.image ? (
          <img
            src={resolveImageUrl(recipe.image)}
            alt={recipe.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-stone-400">
            Chưa có ảnh
          </div>
        )}
      </div>

      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-green-700">
        {recipe.category?.name}
      </p>
      <div className="mt-1 flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-stone-800">{recipe.name}</h1>
        <button
          type="button"
          disabled={toggling}
          onClick={toggle}
          className="flex flex-shrink-0 items-center gap-1 rounded-md border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-100 disabled:cursor-not-allowed"
        >
          <Heart
            size={16}
            className={
              isFavorite ? "fill-red-500 text-red-500" : "text-stone-400"
            }
            aria-hidden="true"
          />
          {isFavorite ? "Đã lưu" : "Lưu yêu thích"}
        </button>
      </div>
      {favoriteError && (
        <p className="mt-1 text-sm text-red-600">{favoriteError}</p>
      )}
      {recipe.description && (
        <p className="mt-2 text-stone-600">{recipe.description}</p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-4 border-y border-stone-200 py-3 text-sm text-stone-600">
        <span className="flex items-center gap-1">
          <Clock size={16} aria-hidden="true" />
          {recipe.cookTime} phút
        </span>
        <span className="flex items-center gap-1">
          <Users size={16} aria-hidden="true" />
          {recipe.servings} khẩu phần
        </span>
        <span>{DIFFICULTY_LABELS[recipe.difficulty]}</span>
        <span className="flex items-center gap-1">
          <Star
            size={16}
            className="fill-yellow-400 text-yellow-400"
            aria-hidden="true"
          />
          {recipe.ratingAverage.toFixed(1)} ({recipe.ratingCount} đánh giá)
        </span>
      </div>

      <div className="mt-6">
        <h2 className="text-lg font-semibold text-stone-800">Nguyên liệu</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-stone-700">
          {recipe.ingredients.map((item) => (
            <li key={item._id}>
              {item.name} — {item.quantity} {item.unit}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <h2 className="text-lg font-semibold text-stone-800">Các bước nấu</h2>
        <div className="mt-6">
          <AddToMealPlan recipeId={id} />
        </div>
        <ol className="mt-2 space-y-3">
          {steps.map((step) => (
            <li key={step._id} className="flex gap-3">
              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-semibold text-green-800">
                {step.order}
              </span>
              <p className="text-stone-700">{step.content}</p>
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-6 text-sm text-stone-500">
        Đăng bởi {recipe.author?.name}
      </p>

      <div className="mt-10 border-t border-stone-200 pt-6">
        <h2 className="text-lg font-semibold text-stone-800">
          Đánh giá & bình luận
        </h2>

        <div className="mt-4">
          {authLoading ? null : user ? (
            <ReviewForm
              key={myReviewData?.review?._id || "new"}
              recipeId={id}
              existingReview={myReviewData?.review}
              onSaved={handleReviewChanged}
              onDeleted={handleReviewChanged}
            />
          ) : (
            <p className="text-sm text-stone-500">
              <Link
                to="/login"
                state={{ from: { pathname: `/recipes/${id}` } }}
                className="font-medium text-green-700 hover:underline"
              >
                Đăng nhập
              </Link>{" "}
              để viết đánh giá
            </p>
          )}
        </div>

        <div className="mt-6">
          {reviewsLoading && (
            <p className="text-sm text-stone-500">Đang tải đánh giá...</p>
          )}
          {!reviewsLoading && reviewData && (
            <ReviewList
              reviews={reviewData.reviews}
              pagination={reviewData.pagination}
              onPageChange={setReviewPage}
              isAdmin={user?.role === "admin"}
              onChanged={handleReviewChanged}
            />
          )}
        </div>
      </div>
    </article>
  );
}
