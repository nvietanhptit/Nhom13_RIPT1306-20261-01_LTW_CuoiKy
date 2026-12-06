import { Router } from "express";
import {
  getReviews,
  getMyReview,
  createReview,
  updateReview,
  deleteReview,
  getAllReviewsForAdmin,
  hideReview,
  unhideReview,
} from "../controllers/reviewController.js";
import {
  reviewRules,
  reviewIdParamRule,
} from "../validators/reviewValidator.js";
import validate from "../middlewares/validate.js";
import { protect, authorize } from "../middlewares/auth.js";

const router = Router({ mergeParams: true });

router.get("/", getReviews);

router.get("/me", protect, getMyReview);
router.post("/", protect, reviewRules, validate, createReview);
router.put("/me", protect, reviewRules, validate, updateReview);
router.delete("/me", protect, deleteReview);

router.get("/admin", protect, authorize("admin"), getAllReviewsForAdmin);
router.patch(
  "/:reviewId/hide",
  protect,
  authorize("admin"),
  reviewIdParamRule,
  validate,
  hideReview,
);
router.patch(
  "/:reviewId/unhide",
  protect,
  authorize("admin"),
  reviewIdParamRule,
  validate,
  unhideReview,
);

export default router;
