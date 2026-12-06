import { Link } from "react-router-dom";
import { Plus, X } from "lucide-react";

export default function MealSlot({ label, recipes, onRemove, onAdd }) {
  return (
    <div className="rounded-xl bg-amber-50 p-3">
      <h3 className="mb-2 text-sm font-semibold text-green-800">{label}</h3>

      {recipes.length === 0 ? (
        <p className="text-sm text-stone-400">Chưa có món</p>
      ) : (
        <ul className="space-y-2">
          {recipes.map((recipe) => (
            <li
              key={recipe._id}
              className="flex items-center justify-between gap-2 rounded-lg bg-white px-3 py-2 text-sm shadow-sm"
            >
              <Link
                to={`/recipes/${recipe._id}`}
                className="truncate font-medium text-stone-800 hover:text-green-700"
              >
                {recipe.name}
              </Link>
              <button
                type="button"
                onClick={() => onRemove(recipe._id)}
                aria-label={`Xóa ${recipe.name} khỏi bữa ăn`}
                className="shrink-0 text-stone-400 hover:text-red-600"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <button
        type="button"
        onClick={onAdd}
        className="mt-3 flex items-center gap-1 text-sm font-medium text-green-700 hover:text-green-900"
      >
        <Plus size={16} aria-hidden="true" />
        Thêm món
      </button>
    </div>
  );
}
