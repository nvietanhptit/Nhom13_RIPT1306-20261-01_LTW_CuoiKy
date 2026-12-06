import mongoose from "mongoose";

const mealItemSchema = new mongoose.Schema(
  {
    day: { type: Number, required: true, min: 0, max: 6 },
    meal: {
      type: String,
      required: true,
      enum: ["breakfast", "lunch", "dinner"],
    },
    recipe: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Recipe",
      required: true,
    },
  },
  { _id: false },
);

const mealPlanSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    items: { type: [mealItemSchema], default: [] },
  },
  { timestamps: true },
);

export default mongoose.model("MealPlan", mealPlanSchema);
