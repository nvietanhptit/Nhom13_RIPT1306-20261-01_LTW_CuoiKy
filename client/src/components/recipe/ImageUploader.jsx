import { useEffect, useId, useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import axiosInstance from "../../api/axiosInstance";
import { resolveImageUrl } from "../../utils/resolveImageUrl";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 2 * 1024 * 1024;

export default function ImageUploader({ value, onChange }) {
  const inputId = useId();
  const [previewUrl, setPreviewUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const displayUrl = previewUrl || resolveImageUrl(value);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";

    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Chỉ chấp nhận ảnh định dạng JPG, PNG hoặc WEBP");
      return;
    }
    if (file.size > MAX_SIZE) {
      setError("Dung lượng ảnh tối đa 2MB");
      return;
    }

    setError("");
    setPreviewUrl(URL.createObjectURL(file));

    const formData = new FormData();
    formData.append("image", file);

    try {
      setUploading(true);
      const res = await axiosInstance.post("/uploads/recipe-image", formData);
      onChange(res.data.imageUrl);
    } catch (err) {
      setError(err.response?.data?.message || "Tải ảnh lên thất bại");
      onChange("");
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = () => {
    setPreviewUrl("");
    onChange("");
    setError("");
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-stone-700">
        Ảnh món ăn
      </label>

      <div className="flex items-center gap-4">
        <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-md border border-dashed border-stone-300 bg-stone-50">
          {displayUrl ? (
            <img
              src={displayUrl}
              alt="Xem trước"
              className="h-full w-full object-cover"
            />
          ) : (
            <ImagePlus className="text-stone-300" aria-hidden="true" />
          )}
        </div>

        <div className="space-y-2">
          <input
            id={inputId}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="flex gap-2">
            <label
              htmlFor={inputId}
              className="cursor-pointer rounded-md border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-100"
            >
              {displayUrl ? "Đổi ảnh" : "Chọn ảnh"}
            </label>
            {displayUrl && !uploading && (
              <button
                type="button"
                onClick={handleRemove}
                className="flex items-center gap-1 rounded-md border border-red-300 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50"
              >
                <X size={14} aria-hidden="true" />
                Xóa
              </button>
            )}
          </div>
          {uploading && (
            <p className="flex items-center gap-1 text-xs text-stone-500">
              <Loader2 size={14} className="animate-spin" aria-hidden="true" />
              Đang tải ảnh lên...
            </p>
          )}
          {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}
