import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { CalendarPlus } from "lucide-react";
import useAuth from "../../hooks/useAuth";
import { addMealItem } from "../../store/mealPlanSlice";
import { DAY_LABELS, MEAL_LABELS } from "../../utils/constants";

export default function AddToMealPlan({ recipeId }) {
  const { user, loading } = useAuth();
  const dispatch = useDispatch();
  const [day, setDay] = useState(0);
  const [meal, setMeal] = useState("lunch");
  const [message, setMessage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  if (loading) return null;

  if (!user) {
    return (
      <p className="text-sm text-stone-600">
        <Link
          to="/login"
          className="font-medium text-green-700 hover:underline"
        >
          Đăng nhập
        </Link>{" "}
        để thêm món vào thực đơn tuần.
      </p>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);
    try {
      await dispatch(addMealItem({ day, meal, recipe: recipeId })).unwrap();
      setMessage({
        type: "success",
        text: `Đã thêm vào ${MEAL_LABELS[meal].toLowerCase()} ${DAY_LABELS[day]}`,
      });
    } catch (errorMessage) {
      setMessage({ type: "error", text: errorMessage });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-green-200 bg-amber-50 p-4"
    >
      <h2 className="mb-3 flex items-center gap-2 font-semibold text-green-800">
        <CalendarPlus size={18} aria-hidden="true" />
        Thêm vào thực đơn tuần
      </h2>

      <div className="flex flex-wrap items-end gap-3">
        <div>
          <label
            htmlFor="mealplan-day"
            className="mb-1 block text-sm text-stone-600"
          >
            Ngày
          </label>
          <select
            id="mealplan-day"
            value={day}
            onChange={(e) => setDay(Number(e.target.value))}
            className="rounded-md border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
          >
            {DAY_LABELS.map((label, index) => (
              <option key={label} value={index}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="mealplan-meal"
            className="mb-1 block text-sm text-stone-600"
          >
            Bữa
          </label>
          <select
            id="mealplan-meal"
            value={meal}
            onChange={(e) => setMeal(e.target.value)}
            className="rounded-md border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
          >
            {Object.entries(MEAL_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-green-700 px-5 py-2 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-60"
        >
          {submitting ? "Đang thêm..." : "Thêm vào thực đơn"}
        </button>
      </div>

      {message && (
        <p
          role={message.type === "error" ? "alert" : "status"}
          className={`mt-3 text-sm ${message.type === "error" ? "text-red-600" : "text-green-700"}`}
        >
          {message.text}
          {message.type === "success" && (
            <>
              {" · "}
              <Link to="/meal-plan" className="font-medium underline">
                Xem thực đơn
              </Link>
            </>
          )}
        </p>
      )}
    </form>
  );
}
