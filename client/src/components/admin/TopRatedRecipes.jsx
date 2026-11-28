import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import useFetch from "../../hooks/useFetch";

export default function TopRatedRecipes() {
  const { data, loading, error } = useFetch("/recipes/top-rated?limit=10");
  const recipes = data?.recipes || [];

  return (
    <section className="rounded-2xl border border-green-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-green-800">
        Món được đánh giá cao nhất
      </h2>

      {loading && <p className="text-sm text-stone-500">Đang tải...</p>}

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      {!loading && !error && recipes.length === 0 && (
        <p className="text-sm text-stone-500">Chưa có món nào được đánh giá.</p>
      )}

      {recipes.length > 0 && (
        <ol className="divide-y divide-stone-100">
          {recipes.map((recipe, index) => (
            <li key={recipe._id} className="flex items-center gap-3 py-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-semibold text-green-800">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <Link
                  to={`/recipes/${recipe._id}`}
                  className="block truncate font-medium text-stone-800 hover:text-green-700"
                >
                  {recipe.name}
                </Link>
                <p className="text-xs text-stone-500">
                  {recipe.category.name} · Đăng bởi {recipe.author.name}
                </p>
              </div>
              <span className="flex shrink-0 items-center gap-1 text-sm font-medium text-stone-700">
                <Star
                  size={16}
                  className="fill-yellow-400 text-yellow-400"
                  aria-hidden="true"
                />
                {recipe.ratingAverage.toFixed(1)}
                <span className="font-normal text-stone-500">
                  ({recipe.ratingCount})
                </span>
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
