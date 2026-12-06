import mongoose from "mongoose";
import Review from "../models/Review.js";
import Recipe from "../models/Recipe.js";
import ApiError from "../utils/ApiError.js";

const recomputeRecipeRating = async (recipeId) => {
  const stats = await Review.aggregate([
    {
      $match: {
        recipe: new mongoose.Types.ObjectId(recipeId),
        isHidden: false,
      },
    },
    {
      $group: {
        _id: null,
        avg: { $avg: "$rating" },
        count: { $sum: 1 },
      },
    },
  ]);

  const { avg = 0, count = 0 } = stats[0] || {};

  await Recipe.findByIdAndUpdate(recipeId, {
    ratingAverage: Math.round(avg * 10) / 10,
    ratingCount: count,
  });
};

export const getReviews = async (recipeId, { page = 1, limit = 10 }) => {
  const pageNumber = Number(page) || 1;
  const limitNumber = Number(limit) || 10;
  const skip = (pageNumber - 1) * limitNumber;

  const filter = { recipe: recipeId, isHidden: false };

  const [reviews, total] = await Promise.all([
    Review.find(filter)
      .populate("user", "name")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNumber),
    Review.countDocuments(filter),
  ]);

  return {
    reviews,
    pagination: {
      page: pageNumber,
      limit: limitNumber,
      total,
      totalPages: Math.ceil(total / limitNumber),
    },
  };
};

export const getMyReview = async (recipeId, userId) => {
  return Review.findOne({ recipe: recipeId, user: userId });
};

export const createReview = async (recipeId, userId, { rating, comment }) => {
  const recipe = await Recipe.findById(recipeId);
  if (!recipe) {
    throw new ApiError(404, "Không tìm thấy công thức");
  }
  if (recipe.status !== "approved") {
    throw new ApiError(400, "Chỉ có thể đánh giá công thức đã được duyệt");
  }

  const existing = await Review.findOne({ recipe: recipeId, user: userId });
  if (existing) {
    throw new ApiError(409, "Bạn đã đánh giá công thức này rồi");
  }

  const review = await Review.create({
    recipe: recipeId,
    user: userId,
    rating,
    comment: comment || "",
  });

  await recomputeRecipeRating(recipeId);
  await review.populate("user", "name");
  return review;
};

export const updateReview = async (recipeId, userId, { rating, comment }) => {
  const review = await Review.findOne({ recipe: recipeId, user: userId });
  if (!review) {
    throw new ApiError(404, "Bạn chưa đánh giá công thức này");
  }

  review.rating = rating;
  review.comment = comment || "";
  await review.save();

  await recomputeRecipeRating(recipeId);
  await review.populate("user", "name");
  return review;
};

export const deleteReview = async (recipeId, userId) => {
  const review = await Review.findOne({ recipe: recipeId, user: userId });
  if (!review) {
    throw new ApiError(404, "Bạn chưa đánh giá công thức này");
  }

  await review.deleteOne();
  await recomputeRecipeRating(recipeId);
};

export const getAllReviewsForAdmin = async (
  recipeId,
  { page = 1, limit = 10 },
) => {
  const pageNumber = Number(page) || 1;
  const limitNumber = Number(limit) || 10;
  const skip = (pageNumber - 1) * limitNumber;

  const filter = { recipe: recipeId };

  const [reviews, total] = await Promise.all([
    Review.find(filter)
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNumber),
    Review.countDocuments(filter),
  ]);

  return {
    reviews,
    pagination: {
      page: pageNumber,
      limit: limitNumber,
      total,
      totalPages: Math.ceil(total / limitNumber),
    },
  };
};

export const hideReview = async (reviewId) => {
  const review = await Review.findById(reviewId);
  if (!review) {
    throw new ApiError(404, "Không tìm thấy đánh giá");
  }

  review.isHidden = true;
  await review.save();
  await recomputeRecipeRating(review.recipe);
  return review;
};

export const unhideReview = async (reviewId) => {
  const review = await Review.findById(reviewId);
  if (!review) {
    throw new ApiError(404, "Không tìm thấy đánh giá");
  }

  review.isHidden = false;
  await review.save();
  await recomputeRecipeRating(review.recipe);
  return review;
};
