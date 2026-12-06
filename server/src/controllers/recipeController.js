import * as recipeService from "../services/recipeService.js";

export const getRecipes = async (req, res) => {
  const { page, limit, search, category, difficulty, maxCookTime, sort } =
    req.query;
  const result = await recipeService.getRecipes({
    page,
    limit,
    search,
    category,
    difficulty,
    maxCookTime,
    sort,
  });
  res.status(200).json(result);
};

export const getRecipeById = async (req, res) => {
  const recipe = await recipeService.getRecipeById(req.params.id);
  res.status(200).json({ recipe });
};

export const getPendingRecipes = async (req, res) => {
  const recipes = await recipeService.getPendingRecipes();
  res.status(200).json({ recipes });
};

export const approveRecipe = async (req, res) => {
  const recipe = await recipeService.approveRecipe(req.params.id);
  res.status(200).json({ recipe });
};

export const rejectRecipe = async (req, res) => {
  await recipeService.rejectRecipe(req.params.id);
  res.status(200).json({ message: "Đã từ chối và xóa công thức" });
};

export const createRecipe = async (req, res) => {
  const recipe = await recipeService.createRecipe(req.body, req.user.id);
  res.status(201).json({ recipe });
};

export const updateRecipe = async (req, res) => {
  const recipe = await recipeService.updateRecipe(
    req.params.id,
    req.body,
    req.user.id,
  );
  res.status(200).json({ recipe });
};

export const deleteRecipe = async (req, res) => {
  await recipeService.deleteRecipe(req.params.id, req.user.id);
  res.status(200).json({ message: "Đã xóa công thức" });
};

export const getMyRecipes = async (req, res) => {
  const { page, limit } = req.query;
  const result = await recipeService.getMyRecipes(req.user.id, { page, limit });
  res.status(200).json(result);
};

export const getRecipeForAdmin = async (req, res) => {
  const recipe = await recipeService.getRecipeForAdmin(req.params.id);
  res.status(200).json({ recipe });
};

export const getRecipeForEdit = async (req, res) => {
  const recipe = await recipeService.getRecipeForEdit(
    req.params.id,
    req.user.id,
  );
  res.status(200).json({ recipe });
};

export const searchRecipesByIngredients = async (req, res) => {
  const { ingredients, page, limit } = req.query;
  const ingredientList = (ingredients || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  const result = await recipeService.searchByIngredients(ingredientList, {
    page,
    limit,
  });
  res.status(200).json(result);
};

export const getTopRatedRecipes = async (req, res) => {
  const recipes = await recipeService.getTopRatedRecipes(req.query.limit);
  res.status(200).json({ recipes });
};
