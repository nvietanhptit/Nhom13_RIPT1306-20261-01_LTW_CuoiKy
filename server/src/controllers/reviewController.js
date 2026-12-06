import * as reviewService from "../services/reviewService.js";

export const getReviews = async (req, res) => {
  const { page, limit } = req.query;
  const result = await reviewService.getReviews(req.params.id, { page, limit });
  res.status(200).json(result);
};

export const getMyReview = async (req, res) => {
  const review = await reviewService.getMyReview(req.params.id, req.user.id);
  res.status(200).json({ review });
};

export const createReview = async (req, res) => {
  const review = await reviewService.createReview(
    req.params.id,
    req.user.id,
    req.body,
  );
  res.status(201).json({ review });
};

export const updateReview = async (req, res) => {
  const review = await reviewService.updateReview(
    req.params.id,
    req.user.id,
    req.body,
  );
  res.status(200).json({ review });
};

export const deleteReview = async (req, res) => {
  await reviewService.deleteReview(req.params.id, req.user.id);
  res.status(200).json({ message: "Đã xóa đánh giá" });
};

export const getAllReviewsForAdmin = async (req, res) => {
  const { page, limit } = req.query;
  const result = await reviewService.getAllReviewsForAdmin(req.params.id, {
    page,
    limit,
  });
  res.status(200).json(result);
};

export const hideReview = async (req, res) => {
  const review = await reviewService.hideReview(req.params.reviewId);
  res.status(200).json({ review });
};

export const unhideReview = async (req, res) => {
  const review = await reviewService.unhideReview(req.params.reviewId);
  res.status(200).json({ review });
};
