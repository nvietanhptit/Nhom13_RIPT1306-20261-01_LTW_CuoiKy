import * as favoriteService from "../services/favoriteService.js";

export const addFavorite = async (req, res) => {
  await favoriteService.addFavorite(req.params.id, req.user.id);
  res.status(201).json({ message: "Đã lưu vào yêu thích" });
};

export const removeFavorite = async (req, res) => {
  await favoriteService.removeFavorite(req.params.id, req.user.id);
  res.status(200).json({ message: "Đã bỏ khỏi yêu thích" });
};

export const checkFavorite = async (req, res) => {
  const favorited = await favoriteService.isFavorite(
    req.params.id,
    req.user.id,
  );
  res.status(200).json({ isFavorite: favorited });
};

export const getMyFavorites = async (req, res) => {
  const { page, limit } = req.query;
  const result = await favoriteService.getMyFavorites(req.user.id, {
    page,
    limit,
  });
  res.status(200).json(result);
};
