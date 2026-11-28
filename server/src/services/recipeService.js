import Recipe from "../models/Recipe.js";
import ApiError from "../utils/ApiError.js";
import Category from "../models/Category.js";
import Review from "../models/Review.js";
import Favorite from "../models/Favorite.js";

export const getRecipes = async ({
  page = 1,
  limit = 10,
  search,
  category,
  difficulty,
  maxCookTime,
  sort,
}) => {
  const pageNumber = Number(page) || 1;
  const limitNumber = Number(limit) || 10;
  const skip = (pageNumber - 1) * limitNumber;
  const sortOptions = {
    newest: { createdAt: -1 },
    rating: { ratingAverage: -1, ratingCount: -1, createdAt: -1 },
  };
  const sortBy = sortOptions[sort] || sortOptions.newest;

  const filter = { status: "approved" };

  if (search) {
    filter.name = { $regex: search.trim(), $options: "i" };
  }
  if (category) {
    filter.category = category;
  }
  if (difficulty) {
    filter.difficulty = difficulty;
  }
  if (maxCookTime) {
    filter.cookTime = { $lte: Number(maxCookTime) };
  }

  const [recipes, total] = await Promise.all([
    Recipe.find(filter)
      .select(
        "name image category cookTime difficulty ratingAverage ratingCount createdAt",
      )
      .populate("category", "name")
      .sort(sortBy)
      .skip(skip)
      .limit(limitNumber),
    Recipe.countDocuments(filter),
  ]);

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

export const getRecipeById = async (id) => {
  const recipe = await Recipe.findOne({ _id: id, status: "approved" })
    .populate("category", "name")
    .populate("author", "name");

  if (!recipe) {
    throw new ApiError(404, "Không tìm thấy công thức");
  }

  return recipe;
};

export const getPendingRecipes = async () => {
  return Recipe.find({ status: "pending" })
    .select("name image category cookTime difficulty author createdAt")
    .populate("category", "name")
    .populate("author", "name email")
    .sort({ createdAt: 1 });
};

export const approveRecipe = async (id) => {
  const recipe = await Recipe.findById(id);
  if (!recipe) {
    throw new ApiError(404, "Không tìm thấy công thức");
  }
  if (recipe.status === "approved") {
    throw new ApiError(409, "Công thức đã được duyệt");
  }

  recipe.status = "approved";
  await recipe.save();
  return recipe;
};

export const rejectRecipe = async (id) => {
  const recipe = await Recipe.findById(id);
  if (!recipe) {
    throw new ApiError(404, "Không tìm thấy công thức");
  }

  await recipe.deleteOne();
  await Promise.all([
    Review.deleteMany({ recipe: id }),
    Favorite.deleteMany({ recipe: id }),
  ]);
};

export const createRecipe = async (data, authorId) => {
  const category = await Category.findById(data.category);
  if (!category) {
    throw new ApiError(404, "Không tìm thấy loại món");
  }

  const ingredients = data.ingredients.map((item) => ({
    name: item.name,
    quantity: item.quantity,
    unit: item.unit || "",
  }));

  const steps = data.steps.map((step, index) => ({
    order: index + 1,
    content: step.content,
  }));

  const recipe = await Recipe.create({
    name: data.name,
    description: data.description || "",
    image: data.image || "",
    category: data.category,
    cookTime: data.cookTime,
    difficulty: data.difficulty,
    servings: data.servings,
    ingredients,
    steps,
    author: authorId,
  });

  await recipe.populate("category", "name");
  return recipe;
};

export const updateRecipe = async (id, data, userId) => {
  const recipe = await Recipe.findById(id);
  if (!recipe) {
    throw new ApiError(404, "Không tìm thấy công thức");
  }
  if (recipe.author.toString() !== userId) {
    throw new ApiError(403, "Bạn không có quyền sửa công thức này");
  }

  const category = await Category.findById(data.category);
  if (!category) {
    throw new ApiError(404, "Không tìm thấy loại món");
  }

  recipe.name = data.name;
  recipe.description = data.description || "";
  recipe.image = data.image || "";
  recipe.category = data.category;
  recipe.cookTime = data.cookTime;
  recipe.difficulty = data.difficulty;
  recipe.servings = data.servings;
  recipe.ingredients = data.ingredients.map((item) => ({
    name: item.name,
    quantity: item.quantity,
    unit: item.unit || "",
  }));
  recipe.steps = data.steps.map((step, index) => ({
    order: index + 1,
    content: step.content,
  }));

  if (recipe.status === "approved") {
    recipe.status = "pending";
  }

  await recipe.save();
  await recipe.populate("category", "name");
  return recipe;
};

export const deleteRecipe = async (id, userId) => {
  const recipe = await Recipe.findById(id);
  if (!recipe) {
    throw new ApiError(404, "Không tìm thấy công thức");
  }
  if (recipe.author.toString() !== userId) {
    throw new ApiError(403, "Bạn không có quyền xóa công thức này");
  }

  await recipe.deleteOne();
  await Promise.all([
    Review.deleteMany({ recipe: id }),
    Favorite.deleteMany({ recipe: id }),
  ]);
};

export const getMyRecipes = async (authorId, { page = 1, limit = 10 }) => {
  const pageNumber = Number(page) || 1;
  const limitNumber = Number(limit) || 10;
  const skip = (pageNumber - 1) * limitNumber;

  const filter = { author: authorId };

  const [recipes, total] = await Promise.all([
    Recipe.find(filter)
      .select(
        "name image category cookTime difficulty status ratingAverage ratingCount createdAt",
      )
      .populate("category", "name")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNumber),
    Recipe.countDocuments(filter),
  ]);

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

export const getRecipeForAdmin = async (id) => {
  const recipe = await Recipe.findById(id)
    .populate("category", "name")
    .populate("author", "name email");

  if (!recipe) {
    throw new ApiError(404, "Không tìm thấy công thức");
  }

  return recipe;
};

export const getRecipeForEdit = async (id, userId) => {
  const recipe = await Recipe.findById(id).populate("category", "name");
  if (!recipe) {
    throw new ApiError(404, "Không tìm thấy công thức");
  }
  if (recipe.author.toString() !== userId) {
    throw new ApiError(403, "Bạn không có quyền sửa công thức này");
  }

  return recipe;
};

export const searchByIngredients = async (
  ingredientNames,
  { page = 1, limit = 10 },
) => {
  const normalized = ingredientNames
    .map((name) => name.trim().toLowerCase())
    .filter(Boolean);

  if (normalized.length === 0) {
    throw new ApiError(400, "Vui lòng nhập ít nhất 1 nguyên liệu");
  }

  const pageNumber = Number(page) || 1;
  const limitNumber = Number(limit) || 10;
  const skip = (pageNumber - 1) * limitNumber;

  const basePipeline = [
    { $match: { status: "approved" } },
    {
      $addFields: {
        lowerIngredientNames: {
          $map: {
            input: "$ingredients.name",
            as: "n",
            in: { $toLower: "$$n" },
          },
        },
      },
    },
    { $match: { lowerIngredientNames: { $in: normalized } } },
    {
      $addFields: {
        matchCount: {
          $size: { $setIntersection: ["$lowerIngredientNames", normalized] },
        },
      },
    },
  ];

  const [recipes, totalResult] = await Promise.all([
    Recipe.aggregate([
      ...basePipeline,
      { $sort: { matchCount: -1, createdAt: -1 } },
      { $skip: skip },
      { $limit: limitNumber },
      {
        $lookup: {
          from: "categories",
          localField: "category",
          foreignField: "_id",
          as: "category",
        },
      },
      { $unwind: "$category" },
      {
        $project: {
          name: 1,
          image: 1,
          cookTime: 1,
          difficulty: 1,
          ratingAverage: 1,
          ratingCount: 1,
          matchCount: 1,
          category: { _id: "$category._id", name: "$category.name" },
        },
      },
    ]),
    Recipe.aggregate([...basePipeline, { $count: "total" }]),
  ]);

  const total = totalResult[0]?.total || 0;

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

export const getTopRatedRecipes = async (limit = 10) => {
  const limitNumber = Math.min(Number(limit) || 10, 20);

  return Recipe.aggregate([
    { $match: { status: "approved", ratingCount: { $gt: 0 } } },
    { $sort: { ratingAverage: -1, ratingCount: -1, createdAt: -1 } },
    { $limit: limitNumber },
    {
      $lookup: {
        from: "categories",
        localField: "category",
        foreignField: "_id",
        as: "category",
      },
    },
    { $unwind: "$category" },
    {
      $lookup: {
        from: "users",
        localField: "author",
        foreignField: "_id",
        as: "author",
      },
    },
    { $unwind: "$author" },
    {
      $project: {
        name: 1,
        image: 1,
        ratingAverage: 1,
        ratingCount: 1,
        category: { _id: "$category._id", name: "$category.name" },
        author: { _id: "$author._id", name: "$author.name" },
      },
    },
  ]);
};
