import { Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import RecipeForm from "../components/recipe/RecipeForm";

export default function CreateRecipePage() {
  const handleSubmit = async (payload) => {
    await axiosInstance.post("/recipes", payload);
  };

  return (
    <section className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold text-stone-800">
        Đăng công thức mới
      </h1>
      <RecipeForm
        submitLabel="Đăng công thức"
        onSubmit={handleSubmit}
        resetAfterSuccess
        successMessage={
          <>
            Đã đăng công thức thành công! Công thức đang chờ admin duyệt.{" "}
            <Link to="/" className="font-medium underline">
              Về trang chủ
            </Link>
          </>
        }
      />
    </section>
  );
}
