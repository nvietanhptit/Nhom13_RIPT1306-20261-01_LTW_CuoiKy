import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import useFetch from "../../hooks/useFetch";
import useDebounce from "../../hooks/useDebounce";

export default function RecipePickerModal({ title, error, onPick, onClose }) {
  const [keyword, setKeyword] = useState("");
  const debouncedKeyword = useDebounce(keyword);
  const inputRef = useRef(null);

  const params = new URLSearchParams({ limit: "6" });
  if (debouncedKeyword.trim()) params.set("search", debouncedKeyword.trim());
  const { data, loading } = useFetch(`/recipes?${params.toString()}`);
  const recipes = data?.recipes || [];

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="picker-title"
        className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2
            id="picker-title"
            className="text-lg font-semibold text-green-800"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="text-stone-500 hover:text-stone-800"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <label htmlFor="picker-search" className="sr-only">
          Tìm công thức theo tên món
        </label>
        <div className="relative">
          <Search
            size={16}
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
          />
          <input
            id="picker-search"
            ref={inputRef}
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Tìm theo tên món..."
            className="w-full rounded-md border border-stone-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
          />
        </div>

        {error && (
          <p role="alert" className="mt-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <ul className="mt-4 max-h-72 space-y-2 overflow-y-auto">
          {loading && <li className="text-sm text-stone-500">Đang tìm...</li>}
          {!loading && recipes.length === 0 && (
            <li className="text-sm text-stone-500">Không tìm thấy công thức</li>
          )}
          {!loading &&
            recipes.map((recipe) => (
              <li key={recipe._id}>
                <button
                  type="button"
                  onClick={() => onPick(recipe._id)}
                  className="flex w-full items-center justify-between rounded-lg border border-stone-200 px-3 py-2 text-left text-sm hover:border-green-500 hover:bg-green-50"
                >
                  <span className="font-medium text-stone-800">
                    {recipe.name}
                  </span>
                  <span className="text-stone-500">{recipe.cookTime} phút</span>
                </button>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
