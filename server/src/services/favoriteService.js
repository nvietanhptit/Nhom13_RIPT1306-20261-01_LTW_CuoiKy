import Favorite from "../models/Favorite.js";
import Recipe from "../models/Recipe.js";
import ApiError from "../utils/ApiError.js";

export const addFavorite = async (recipeId, userId) => {
  const recipe = await Recipe.findById(recipeId);
  if (!recipe) {
    throw new ApiError(404, "Không tìm thấy công thức");
  }
  if (recipe.status !== "approved") {
    throw new ApiError(400, "Chỉ có thể lưu công thức đã được duyệt");
  }

  const existing = await Favorite.findOne({ user: userId, recipe: recipeId });
  if (existing) {
    throw new ApiError(409, "Bạn đã lưu công thức này rồi");
  }

  await Favorite.create({ user: userId, recipe: recipeId });
};

export const removeFavorite = async (recipeId, userId) => {
  const result = await Favorite.findOneAndDelete({
    user: userId,
    recipe: recipeId,
  });
  if (!result) {
    throw new ApiError(404, "Bạn chưa lưu công thức này");
  }
};

export const isFavorite = async (recipeId, userId) => {
  const favorite = await Favorite.findOne({ user: userId, recipe: recipeId });
  return Boolean(favorite);
};

export const getMyFavorites = async (userId, { page = 1, limit = 10 }) => {
  const pageNumber = Number(page) || 1;
  const limitNumber = Number(limit) || 10;
  const skip = (pageNumber - 1) * limitNumber;

  const filter = { user: userId };

  const [favorites, total] = await Promise.all([
    Favorite.find(filter)
      .populate({
        path: "recipe",
        select:
          "name image category cookTime difficulty ratingAverage ratingCount status",
        populate: { path: "category", select: "name" },
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNumber),
    Favorite.countDocuments(filter),
  ]);

  const recipes = favorites
    .filter((fav) => fav.recipe !== null)
    .map((fav) => fav.recipe);

  return {
    recipes,
    pagination: {
      page: pageNumber,
      limit: limitNumber,
      total,
      totalPages: Math.ceil(total / limitNumber),
    },
  };
};
