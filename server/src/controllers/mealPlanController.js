import * as mealPlanService from "../services/mealPlanService.js";

export const getMealPlan = async (req, res) => {
  const result = await mealPlanService.getMealPlan(req.user.id);
  res.status(200).json(result);
};

export const addMealItem = async (req, res) => {
  const { day, meal, recipe } = req.body;
  const result = await mealPlanService.addMealItem(req.user.id, {
    day: Number(day),
    meal,
    recipe,
  });
  res.status(201).json(result);
};

export const removeMealItem = async (req, res) => {
  const { day, meal, recipe } = req.query;
  const result = await mealPlanService.removeMealItem(req.user.id, {
    day: Number(day),
    meal,
    recipe,
  });
  res.status(200).json(result);
};
