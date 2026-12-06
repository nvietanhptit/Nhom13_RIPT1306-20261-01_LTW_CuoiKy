import { body } from "express-validator";

export const createRecipeRules = [
  body("name")
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage("Tên món ăn phải từ 3 đến 100 ký tự"),
  body("description")
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage("Mô tả tối đa 500 ký tự"),
  body("image").optional().trim(),
  body("category").isMongoId().withMessage("Vui lòng chọn loại món hợp lệ"),
  body("cookTime")
    .isInt({ min: 1 })
    .withMessage("Thời gian nấu phải là số nguyên lớn hơn 0")
    .toInt(),
  body("difficulty")
    .isIn(["easy", "medium", "hard"])
    .withMessage("Độ khó không hợp lệ"),
  body("servings")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Khẩu phần phải là số nguyên lớn hơn 0")
    .toInt(),

  body("ingredients")
    .isArray({ min: 1 })
    .withMessage("Công thức phải có ít nhất 1 nguyên liệu"),
  body("ingredients.*.name")
    .trim()
    .notEmpty()
    .withMessage("Tên nguyên liệu không được để trống"),
  body("ingredients.*.quantity")
    .trim()
    .notEmpty()
    .withMessage("Số lượng nguyên liệu không được để trống"),

  body("steps")
    .isArray({ min: 1 })
    .withMessage("Công thức phải có ít nhất 1 bước nấu"),
  body("steps.*.content")
    .trim()
    .notEmpty()
    .withMessage("Nội dung bước nấu không được để trống"),
];
