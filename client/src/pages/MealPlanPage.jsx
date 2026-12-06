import { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addMealItem,
  clearMealPlanError,
  fetchMealPlan,
  removeMealItem,
} from "../store/mealPlanSlice";
import MealSlot from "../components/mealplan/MealSlot";
import RecipePickerModal from "../components/mealplan/RecipePickerModal";
import { DAY_LABELS, MEAL_LABELS } from "../utils/constants";
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

export default function MealPlanPage() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.mealPlan);
  const [picker, setPicker] = useState(null);
  const [pickerError, setPickerError] = useState("");

  useEffect(() => {
    dispatch(fetchMealPlan());
  }, [dispatch]);

  const recipesBySlot = useMemo(
    () =>
      items.reduce((map, item) => {
        const key = `${item.day}-${item.meal}`;
        return { ...map, [key]: [...(map[key] || []), item.recipe] };
      }, {}),
    [items],
  );

  const closePicker = useCallback(() => {
    setPicker(null);
    setPickerError("");
    dispatch(clearMealPlanError());
  }, [dispatch]);

  const handlePick = async (recipeId) => {
    try {
      await dispatch(
        addMealItem({ day: picker.day, meal: picker.meal, recipe: recipeId }),
      ).unwrap();
      closePicker();
    } catch (message) {
      setPickerError(message);
    }
  };

  const handleRemove = (day, meal, recipeId) => {
    dispatch(removeMealItem({ day, meal, recipe: recipeId }));
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-green-800">Thực đơn tuần</h1>
        <Link
          to="/shopping-list"
          className="flex items-center gap-2 rounded-full bg-green-700 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-green-800"
        >
          <ShoppingCart size={16} aria-hidden="true" />
          Danh sách đi chợ
        </Link>
      </div>

      {loading && <p className="text-stone-500">Đang tải thực đơn...</p>}

      {error && !picker && (
        <p role="alert" className="mb-4 text-red-600">
          {error}
        </p>
      )}

      <div className="space-y-4">
        {DAY_LABELS.map((dayLabel, day) => (
          <article
            key={dayLabel}
            className="rounded-2xl border border-green-200 bg-white p-4 shadow-sm"
          >
            <h2 className="mb-3 text-lg font-semibold text-stone-800">
              {dayLabel}
            </h2>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {Object.entries(MEAL_LABELS).map(([meal, mealLabel]) => (
                <MealSlot
                  key={meal}
                  label={mealLabel}
                  recipes={recipesBySlot[`${day}-${meal}`] || []}
                  onAdd={() => setPicker({ day, meal })}
                  onRemove={(recipeId) => handleRemove(day, meal, recipeId)}
                />
              ))}
            </div>
          </article>
        ))}
      </div>

      {picker && (
        <RecipePickerModal
          title={`Thêm món vào ${MEAL_LABELS[picker.meal].toLowerCase()} ${DAY_LABELS[picker.day]}`}
          error={pickerError}
          onPick={handlePick}
          onClose={closePicker}
        />
      )}
    </section>
  );
}
