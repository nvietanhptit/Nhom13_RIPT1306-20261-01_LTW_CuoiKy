import MealPlan from "../models/MealPlan.js";
import Recipe from "../models/Recipe.js";
import ApiError from "../utils/ApiError.js";

const RECIPE_FIELDS = "name image cookTime difficulty servings ingredients";

const isSameItem = (item, { day, meal, recipe }) =>
  item.day === day && item.meal === meal && item.recipe.toString() === recipe;

export const getMealPlan = async (userId) => {
  const plan = await MealPlan.findOne({ user: userId }).populate(
    "items.recipe",
    RECIPE_FIELDS,
  );
  const items = plan ? plan.items.filter((item) => item.recipe) : [];
  return { items };
};

export const addMealItem = async (userId, data) => {
  const exists = await Recipe.exists({ _id: data.recipe, status: "approved" });
  if (!exists) {
    throw new ApiError(404, "Không tìm thấy công thức");
  }

  const plan =
    (await MealPlan.findOne({ user: userId })) ||
    new MealPlan({ user: userId });

  if (plan.items.some((item) => isSameItem(item, data))) {
    throw new ApiError(409, "Món này đã có trong bữa ăn");
  }

  plan.items.push(data);
  await plan.save();
  return getMealPlan(userId);
};

export const removeMealItem = async (userId, data) => {
  const plan = await MealPlan.findOne({ user: userId });
  const remaining = plan
    ? plan.items.filter((item) => !isSameItem(item, data))
    : [];

  if (!plan || remaining.length === plan.items.length) {
    throw new ApiError(404, "Không tìm thấy món trong bữa ăn");
  }

  plan.items = remaining;
  await plan.save();
  return getMealPlan(userId);
};
