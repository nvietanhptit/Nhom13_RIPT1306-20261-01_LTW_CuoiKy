import { body, query } from "express-validator";

const MEALS = ["breakfast", "lunch", "dinner"];

export const addMealItemRules = [
  body("day").isInt({ min: 0, max: 6 }).withMessage("Ngày phải từ 0 đến 6"),
  body("meal").isIn(MEALS).withMessage("Bữa ăn không hợp lệ"),
  body("recipe").isMongoId().withMessage("Mã công thức không hợp lệ"),
];

export const removeMealItemRules = [
  query("day").isInt({ min: 0, max: 6 }).withMessage("Ngày phải từ 0 đến 6"),
  query("meal").isIn(MEALS).withMessage("Bữa ăn không hợp lệ"),
  query("recipe").isMongoId().withMessage("Mã công thức không hợp lệ"),
];
