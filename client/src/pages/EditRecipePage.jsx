import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import useFetch from "../hooks/useFetch";
import RecipeForm from "../components/recipe/RecipeForm";

export default function EditRecipePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading, error } = useFetch(`/recipes/${id}/edit`);

  const handleSubmit = async (payload) => {
    await axiosInstance.put(`/recipes/${id}`, payload);
  };

  if (loading) {
    return <p className="py-12 text-center text-stone-500">Đang tải...</p>;
  }

  if (error) {
    return (
      <p role="alert" className="py-12 text-center text-red-600">
        {error}
      </p>
    );
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold text-stone-800">Sửa công thức</h1>
      <RecipeForm
        initialData={data.recipe}
        submitLabel="Lưu thay đổi"
        onSubmit={handleSubmit}
        onSuccess={() => navigate("/recipes/mine")}
      />
    </section>
  );
}
