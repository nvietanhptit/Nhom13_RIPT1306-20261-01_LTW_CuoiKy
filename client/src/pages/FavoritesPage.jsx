import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import RecipeCard from "../components/recipe/RecipeCard";
import Pagination from "../components/common/Pagination";

const PAGE_SIZE = 8;

export default function FavoritesPage() {
  const [page, setPage] = useState(1);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const fetchFavorites = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await axiosInstance.get(
          `/favorites?page=${page}&limit=${PAGE_SIZE}`,
        );
        if (!ignore) setResult(res.data);
      } catch (err) {
        if (!ignore)
          setError(err.response?.data?.message || "Không tải được danh sách");
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchFavorites();

    return () => {
      ignore = true;
    };
  }, [page]);

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleFavoriteChange = (recipeId, isFavorite) => {
    if (isFavorite) return;

    setResult((prev) => ({
      ...prev,
      recipes: prev.recipes.filter((recipe) => recipe._id !== recipeId),
    }));
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold text-stone-800">
        Món ăn yêu thích
      </h1>

      {loading && <p className="text-center text-stone-500">Đang tải...</p>}

      {!loading && error && (
        <p role="alert" className="text-center text-red-600">
          {error}
        </p>
      )}

      {!loading && !error && result?.recipes.length === 0 && (
        <p className="text-center text-stone-500">Bạn chưa lưu công thức nào</p>
      )}

      {!loading && !error && result?.recipes.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {result.recipes.map((recipe) => (
              <RecipeCard
                key={recipe._id}
                recipe={recipe}
                onFavoriteChange={handleFavoriteChange}
              />
            ))}
          </div>

          <Pagination
            page={result.pagination.page}
            totalPages={result.pagination.totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </section>
  );
}
