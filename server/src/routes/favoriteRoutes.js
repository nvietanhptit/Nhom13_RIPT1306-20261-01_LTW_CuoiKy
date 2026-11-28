import { Router } from "express";
import {
  addFavorite,
  removeFavorite,
  checkFavorite,
  getMyFavorites,
} from "../controllers/favoriteController.js";
import { idParamRule } from "../validators/categoryValidator.js";
import validate from "../middlewares/validate.js";
import { protect } from "../middlewares/auth.js";

const router = Router();

router.get("/", protect, getMyFavorites);

router.get("/:id/me", protect, idParamRule, validate, checkFavorite);
router.post("/:id", protect, idParamRule, validate, addFavorite);
router.delete("/:id", protect, idParamRule, validate, removeFavorite);

export default router;
