import { Link } from "react-router-dom";
import { Clock, Star } from "lucide-react";
import { DIFFICULTY_LABELS } from "../../utils/constants";
import { resolveImageUrl } from "../../utils/resolveImageUrl";
import { Heart } from "lucide-react";
import useFavorite from "../../hooks/useFavorite";

export default function RecipeCard({ recipe, onFavoriteChange }) {
  const { isFavorite, toggling, toggle } = useFavorite(recipe._id, {
    onChange: onFavoriteChange
      ? (value) => onFavoriteChange(recipe._id, value)
      : undefined,
  });

  const handleToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggle();
  };
  return (
    <Link
      to={`/recipes/${recipe._id}`}
      className="group block overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-stone-100">
        <button
          type="button"
          disabled={toggling}
          onClick={handleToggle}
          aria-label={isFavorite ? "Bỏ yêu thích" : "Thêm vào yêu thích"}
          className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow hover:bg-white disabled:cursor-not-allowed"
        >
          <Heart
            size={16}
            className={
              isFavorite ? "fill-red-500 text-red-500" : "text-stone-400"
            }
            aria-hidden="true"
          />
        </button>
        {recipe.matchCount !== undefined && (
          <span className="absolute left-2 top-2 z-10 rounded-full bg-green-700/90 px-2 py-0.5 text-xs font-medium text-white">
            Khớp {recipe.matchCount} nguyên liệu
          </span>
        )}
        {recipe.image ? (
          <img
            src={resolveImageUrl(recipe.image)}
            alt={recipe.name}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-stone-400">
            Chưa có ảnh
          </div>
        )}
      </div>

      <div className="space-y-2 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-green-700">
          {recipe.category?.name}
        </p>
        <h3 className="line-clamp-1 font-semibold text-stone-800">
          {recipe.name}
        </h3>

        <div className="flex items-center justify-between text-sm text-stone-500">
          <span className="flex items-center gap-1">
            <Clock size={14} aria-hidden="true" />
            {recipe.cookTime} phút
          </span>
          <span>{DIFFICULTY_LABELS[recipe.difficulty]}</span>
          <span className="flex items-center gap-1">
            <Star
              size={14}
              className="fill-yellow-400 text-yellow-400"
              aria-hidden="true"
            />
            {recipe.ratingAverage.toFixed(1)} ({recipe.ratingCount})
          </span>
        </div>
      </div>
    </Link>
  );
}
