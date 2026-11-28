export const uploadRecipeImage = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "Vui lòng chọn ảnh để tải lên" });
  }

  const imageUrl = `/uploads/recipes/${req.file.filename}`;
  res.status(201).json({ imageUrl });
};
