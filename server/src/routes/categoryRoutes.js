import { Router } from "express";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";
import { categoryRules, idParamRule } from "../validators/categoryValidator.js";
import validate from "../middlewares/validate.js";
import { protect, authorize } from "../middlewares/auth.js";

const router = Router();

router.get("/", getCategories);

router.post(
  "/",
  protect,
  authorize("admin"),
  categoryRules,
  validate,
  createCategory,
);
router.put(
  "/:id",
  protect,
  authorize("admin"),
  idParamRule,
  categoryRules,
  validate,
  updateCategory,
);
router.delete(
  "/:id",
  protect,
  authorize("admin"),
  idParamRule,
  validate,
  deleteCategory,
);

export default router;
