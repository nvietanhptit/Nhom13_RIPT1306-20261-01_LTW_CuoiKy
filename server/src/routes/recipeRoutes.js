import { Router } from "express";
import {
  getRecipes,
  getRecipeById,
  getPendingRecipes,
  getMyRecipes,
  getRecipeForAdmin,
  getRecipeForEdit,
  searchRecipesByIngredients,
  approveRecipe,
  rejectRecipe,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  getTopRatedRecipes,
} from "../controllers/recipeController.js";
import { idParamRule } from "../validators/categoryValidator.js";
import reviewRoutes from "./reviewRoutes.js";
import { createRecipeRules } from "../validators/recipeValidator.js";
import validate from "../middlewares/validate.js";
import { protect, authorize } from "../middlewares/auth.js";

const router = Router();

router.get("/", getRecipes);

router.get("/search-by-ingredients", searchRecipesByIngredients);

router.post("/", protect, createRecipeRules, validate, createRecipe);

router.get("/pending", protect, authorize("admin"), getPendingRecipes);
router.get("/mine", protect, getMyRecipes);
router.get("/top-rated", protect, authorize("admin"), getTopRatedRecipes);

router.get("/:id", idParamRule, validate, getRecipeById);
router.use("/:id/reviews", idParamRule, validate, reviewRoutes);

router.get(
  "/:id/review",
  protect,
  authorize("admin"),
  idParamRule,
  validate,
  getRecipeForAdmin,
);
router.get("/:id/edit", protect, idParamRule, validate, getRecipeForEdit);

router.put(
  "/:id",
  protect,
  idParamRule,
  createRecipeRules,
  validate,
  updateRecipe,
);
router.delete("/:id", protect, idParamRule, validate, deleteRecipe);

router.patch(
  "/:id/approve",
  protect,
  authorize("admin"),
  idParamRule,
  validate,
  approveRecipe,
);
router.delete(
  "/:id/reject",
  protect,
  authorize("admin"),
  idParamRule,
  validate,
  rejectRecipe,
);

export default router;
