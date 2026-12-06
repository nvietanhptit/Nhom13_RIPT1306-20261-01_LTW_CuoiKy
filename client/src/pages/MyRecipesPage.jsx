import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import Pagination from "../components/common/Pagination";
import { DIFFICULTY_LABELS } from "../utils/constants";
import { resolveImageUrl } from "../utils/resolveImageUrl";

const STATUS_LABELS = {
  pending: "Chờ duyệt",
  approved: "Đã duyệt",
};

const PAGE_SIZE = 8;

export default function MyRecipesPage() {
  const [page, setPage] = useState(1);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    let ignore = false;

    const fetchMine = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await axiosInstance.get(
          `/recipes/mine?page=${page}&limit=${PAGE_SIZE}`,
        );
        if (!ignore) setResult(res.data);
      } catch (err) {
        if (!ignore)
          setError(err.response?.data?.message || "Không tải được danh sách");
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchMine();

    return () => {
      ignore = true;
    };
  }, [page]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Xóa công thức này? Hành động không thể hoàn tác.",
    );
    if (!confirmed) return;

    try {
      setActionError("");
      setDeletingId(id);
      await axiosInstance.delete(`/recipes/${id}`);
      setResult((prev) => ({
        ...prev,
        recipes: prev.recipes.filter((recipe) => recipe._id !== id),
      }));
    } catch (err) {
      setActionError(err.response?.data?.message || "Không xóa được công thức");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-stone-800">Công thức của tôi</h1>
        <Link
          to="/recipes/new"
          className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
        >
          Đăng công thức mới
        </Link>
      </div>

      {loading && <p className="text-center text-stone-500">Đang tải...</p>}

      {!loading && error && (
        <p role="alert" className="text-center text-red-600">
          {error}
        </p>
      )}

      {actionError && (
        <p
          role="alert"
          className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {actionError}
        </p>
      )}

      {!loading && !error && result?.recipes.length === 0 && (
        <p className="text-center text-stone-500">
          Bạn chưa đăng công thức nào
        </p>
      )}

      {!loading && !error && result?.recipes.length > 0 && (
        <>
          <ul className="space-y-3">
            {result.recipes.map((recipe) => (
              <li
                key={recipe._id}
                className="flex flex-col gap-3 rounded-lg border border-stone-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-md bg-stone-100">
                    {recipe.image ? (
                      <img
                        src={resolveImageUrl(recipe.image)}
                        alt={recipe.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[10px] text-stone-400">
                        Không ảnh
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-stone-800">
                      {recipe.name}
                    </p>
                    <p className="text-sm text-stone-500">
                      {recipe.category?.name} · {recipe.cookTime} phút ·{" "}
                      {DIFFICULTY_LABELS[recipe.difficulty]}
                    </p>
                    <span
                      className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                        recipe.status === "approved"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {STATUS_LABELS[recipe.status]}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link
                    to={`/recipes/${recipe._id}/edit`}
                    className="flex items-center gap-1 rounded-md border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-100"
                  >
                    <Pencil size={14} aria-hidden="true" />
                    Sửa
                  </Link>
                  <button
                    type="button"
                    disabled={deletingId === recipe._id}
                    onClick={() => handleDelete(recipe._id)}
                    className="flex items-center gap-1 rounded-md border border-red-300 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    Xóa
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <Pagination
            page={result.pagination.page}
            totalPages={result.pagination.totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </section>
  );
}
