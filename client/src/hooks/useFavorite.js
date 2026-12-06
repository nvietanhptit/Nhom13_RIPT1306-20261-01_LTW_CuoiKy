import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import useAuth from "./useAuth";

const useFavorite = (recipeId, { onChange } = {}) => {
  const { user } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);
  const [checking, setChecking] = useState(Boolean(user));
  const [toggling, setToggling] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user || !recipeId) {
      setChecking(false);
      return;
    }

    let ignore = false;

    const check = async () => {
      try {
        setChecking(true);
        const res = await axiosInstance.get(`/favorites/${recipeId}/me`);
        if (!ignore) setIsFavorite(res.data.isFavorite);
      } catch {
        if (!ignore) setIsFavorite(false);
      } finally {
        if (!ignore) setChecking(false);
      }
    };

    check();

    return () => {
      ignore = true;
    };
  }, [user, recipeId]);

  const toggle = async () => {
    if (!user) {
      setError("Vui lòng đăng nhập để lưu công thức yêu thích");
      return;
    }

    try {
      setToggling(true);
      setError("");
      if (isFavorite) {
        await axiosInstance.delete(`/favorites/${recipeId}`);
        setIsFavorite(false);
        onChange?.(false);
      } else {
        await axiosInstance.post(`/favorites/${recipeId}`, {});
        setIsFavorite(true);
        onChange?.(true);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Thao tác thất bại");
    } finally {
      setToggling(false);
    }
  };

  return { isFavorite, checking, toggling, error, toggle };
};

export default useFavorite;
