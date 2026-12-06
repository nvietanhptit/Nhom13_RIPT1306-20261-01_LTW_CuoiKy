import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchMealPlan } from "../store/mealPlanSlice";
import useLocalStorage from "../hooks/useLocalStorage";
import { buildShoppingList, formatQuantity } from "../utils/shoppingList";

export default function ShoppingListPage() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.mealPlan);
  const [checked, setChecked] = useLocalStorage("shoppingChecked", {});

  useEffect(() => {
    dispatch(fetchMealPlan());
  }, [dispatch]);

  const shoppingList = useMemo(() => buildShoppingList(items), [items]);
  const boughtCount = shoppingList.filter((item) => checked[item.key]).length;

  const toggleItem = (key) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-green-800">Danh sách đi chợ</h1>
        {shoppingList.length > 0 && (
          <p className="text-sm font-medium text-stone-600">
            Đã mua {boughtCount}/{shoppingList.length}
          </p>
        )}
      </div>

      {loading && <p className="text-stone-500">Đang tải...</p>}

      {error && (
        <p role="alert" className="text-red-600">
          {error}
        </p>
      )}

      {!loading && !error && shoppingList.length === 0 && (
        <div className="rounded-2xl bg-amber-50 p-6 text-center">
          <p className="text-stone-600">
            Thực đơn đang trống nên chưa có gì cần mua.
          </p>
          <Link
            to="/meal-plan"
            className="mt-3 inline-block font-medium text-green-700 hover:underline"
          >
            Lên thực đơn tuần
          </Link>
        </div>
      )}

      {shoppingList.length > 0 && (
        <>
          <ul className="divide-y divide-stone-100 rounded-2xl border border-green-200 bg-white shadow-sm">
            {shoppingList.map((item) => (
              <li key={item.key}>
                <label className="flex cursor-pointer items-center gap-3 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={Boolean(checked[item.key])}
                    onChange={() => toggleItem(item.key)}
                    className="h-5 w-5 accent-green-600"
                  />
                  <span
                    className={`flex-1 ${checked[item.key] ? "text-stone-400 line-through" : "text-stone-800"}`}
                  >
                    {item.name}
                  </span>
                  <span
                    className={`text-sm ${checked[item.key] ? "text-stone-400" : "text-stone-600"}`}
                  >
                    {formatQuantity(item)}
                  </span>
                </label>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setChecked({})}
            className="mt-4 text-sm font-medium text-stone-600 hover:text-red-600"
          >
            Bỏ đánh dấu tất cả
          </button>
        </>
      )}
    </section>
  );
}
