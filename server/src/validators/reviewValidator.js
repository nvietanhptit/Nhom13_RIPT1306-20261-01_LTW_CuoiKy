import { body, param } from "express-validator";

export const reviewRules = [
  body("rating")
    .isInt({ min: 1, max: 5 })
    .withMessage("Số sao phải từ 1 đến 5")
    .toInt(),
  body("comment")
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage("Bình luận tối đa 500 ký tự"),
];

export const reviewIdParamRule = [
  param("reviewId").isMongoId().withMessage("ID đánh giá không hợp lệ"),
];
