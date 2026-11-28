import { Router } from "express";
import {
  getMealPlan,
  addMealItem,
  removeMealItem,
} from "../controllers/mealPlanController.js";
import {
  addMealItemRules,
  removeMealItemRules,
} from "../validators/mealPlanValidator.js";
import validate from "../middlewares/validate.js";
import { protect } from "../middlewares/auth.js";

const router = Router();

router.use(protect);

router.get("/", getMealPlan);
router.post("/items", addMealItemRules, validate, addMealItem);
router.delete("/items", removeMealItemRules, validate, removeMealItem);

export default router;
