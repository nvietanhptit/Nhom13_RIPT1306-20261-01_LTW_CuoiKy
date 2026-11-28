import "dotenv/config";
import mongoose from "mongoose";
import Recipe from "../models/Recipe.js";
import { SEED_IMAGES } from "./seedImageMap.js";

const run = async () => {
  await mongoose.connect(process.env.MONGODB_URI);

  for (const [name, image] of Object.entries(SEED_IMAGES)) {
    const result = await Recipe.updateOne({ name }, { image });
    console.log(
      result.matchedCount
        ? `Đã gắn ảnh: ${name}`
        : `Không tìm thấy món: ${name}`,
    );
  }
};

run()
  .catch((error) => {
    console.error("Gắn ảnh thất bại:", error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
