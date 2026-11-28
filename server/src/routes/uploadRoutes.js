import { Router } from "express";
import upload from "../middlewares/upload.js";
import { protect } from "../middlewares/auth.js";
import { uploadRecipeImage } from "../controllers/uploadController.js";

const router = Router();

router.post(
  "/recipe-image",
  protect,
  upload.single("image"),
  uploadRecipeImage,
);

export default router;
