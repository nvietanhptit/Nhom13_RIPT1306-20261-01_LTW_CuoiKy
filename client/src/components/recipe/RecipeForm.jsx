import { useRef, useState } from "react";
import ImageUploader from "./ImageUploader";
import IngredientFields from "./IngredientFields";
import StepFields from "./StepFields";
import FormField from "../common/FormField";
import useFetch from "../../hooks/useFetch";
import { DIFFICULTY_LABELS } from "../../utils/constants";
import { validateRecipeForm } from "../../utils/validators";

const emptyIngredient = () => ({
  id: crypto.randomUUID(),
  name: "",
  quantity: "",
  unit: "",
});
const emptyStep = () => ({ id: crypto.randomUUID(), content: "" });

const buildInitialValues = (initialData) => ({
  name: initialData?.name || "",
  description: initialData?.description || "",
  category: initialData?.category?._id || initialData?.category || "",
  cookTime: initialData ? String(initialData.cookTime) : "",
  difficulty: initialData?.difficulty || "",
  servings: initialData ? String(initialData.servings) : "2",
});

const buildInitialIngredients = (initialData) =>
  initialData?.ingredients?.length
    ? initialData.ingredients.map((item) => ({
        id: item._id || crypto.randomUUID(),
        name: item.name,
        quantity: item.quantity,
        unit: item.unit || "",
      }))
    : [emptyIngredient()];

const buildInitialSteps = (initialData) =>
  initialData?.steps?.length
    ? initialData.steps
        .slice()
        .sort((a, b) => a.order - b.order)
        .map((step) => ({
          id: step._id || crypto.randomUUID(),
          content: step.content,
        }))
    : [emptyStep()];

export default function RecipeForm({
  initialData = null,
  submitLabel,
  onSubmit,
  onSuccess,
  resetAfterSuccess = false,
  successMessage,
}) {
  const { data: categoryData } = useFetch("/categories");
  const categories = categoryData?.categories || [];

  const [values, setValues] = useState(() => buildInitialValues(initialData));
  const [image, setImage] = useState(initialData?.image || "");
  const [ingredients, setIngredients] = useState(() =>
    buildInitialIngredients(initialData),
  );
  const [steps, setSteps] = useState(() => buildInitialSteps(initialData));
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const errorRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleNonNegativeChange = (e) => {
    const { name, value } = e.target;
    const sanitized = value.replace(/-/g, "");
    setValues((prev) => ({ ...prev, [name]: sanitized }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const blockMinusKey = (e) => {
    if (e.key === "-" || e.key === "e" || e.key === "+") {
      e.preventDefault();
    }
  };

  const handleIngredientsChange = (next) => {
    setIngredients(next);
    setErrors((prev) => ({ ...prev, ingredients: "" }));
  };

  const handleStepsChange = (next) => {
    setSteps(next);
    setErrors((prev) => ({ ...prev, steps: "" }));
  };

  const resetForm = () => {
    setValues(buildInitialValues(null));
    setImage("");
    setIngredients([emptyIngredient()]);
    setSteps([emptyStep()]);
    setErrors({});
    setFormKey((prev) => prev + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess(false);

    const validationErrors = validateRecipeForm({
      ...values,
      ingredients,
      steps,
    });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      errorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const payload = {
      ...values,
      cookTime: Number(values.cookTime),
      servings: Number(values.servings) || 2,
      image,
      ingredients: ingredients.map(({ name, quantity, unit }) => ({
        name,
        quantity,
        unit,
      })),
      steps: steps.map(({ content }) => ({ content })),
    };

    try {
      setSubmitting(true);
      setServerError("");
      await onSubmit(payload);

      if (resetAfterSuccess) {
        setSuccess(true);
        resetForm();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      onSuccess?.();
    } catch (err) {
      setServerError(
        err.response?.data?.message ||
          "Không kết nối được máy chủ, vui lòng thử lại",
      );
      errorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {success && successMessage && (
        <div
          role="status"
          className="mb-4 rounded-md bg-green-50 px-3 py-2 text-sm text-green-700"
        >
          {successMessage}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-lg border border-stone-200 bg-white p-6 shadow-sm"
      >
        <div ref={errorRef}>
          {serverError && (
            <p
              role="alert"
              className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700"
            >
              {serverError}
            </p>
          )}
        </div>

        <FormField
          label="Tên món ăn"
          name="name"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="Ví dụ: Phở bò"
        />

        <div className="space-y-1">
          <label className="block text-sm font-medium text-stone-700">
            Mô tả
          </label>
          <textarea
            name="description"
            value={values.description}
            onChange={handleChange}
            rows={3}
            placeholder="Mô tả ngắn về món ăn (không bắt buộc)"
            className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
          />
        </div>

        <ImageUploader key={formKey} value={image} onChange={setImage} />

        <div className="space-y-1">
          <label className="block text-sm font-medium text-stone-700">
            Loại món
          </label>
          <select
            name="category"
            value={values.category}
            onChange={handleChange}
            className={`w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 ${
              errors.category
                ? "border-red-400 focus:ring-red-200"
                : "border-stone-300 focus:border-green-500 focus:ring-green-200"
            }`}
          >
            <option value="">-- Chọn loại món --</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="text-sm text-red-600">{errors.category}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormField
            label="Thời gian nấu (phút)"
            name="cookTime"
            type="number"
            min="1"
            value={values.cookTime}
            onChange={handleNonNegativeChange}
            onKeyDown={blockMinusKey}
            error={errors.cookTime}
            placeholder="30"
          />
          <FormField
            label="Khẩu phần"
            name="servings"
            type="number"
            min="1"
            value={values.servings}
            onChange={handleNonNegativeChange}
            onKeyDown={blockMinusKey}
            placeholder="2"
          />
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-medium text-stone-700">
            Độ khó
          </label>
          <select
            name="difficulty"
            value={values.difficulty}
            onChange={handleChange}
            className={`w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 ${
              errors.difficulty
                ? "border-red-400 focus:ring-red-200"
                : "border-stone-300 focus:border-green-500 focus:ring-green-200"
            }`}
          >
            <option value="">-- Chọn độ khó --</option>
            {Object.entries(DIFFICULTY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          {errors.difficulty && (
            <p className="text-sm text-red-600">{errors.difficulty}</p>
          )}
        </div>

        <IngredientFields
          items={ingredients}
          onChange={handleIngredientsChange}
        />
        {errors.ingredients && (
          <p className="text-sm text-red-600">{errors.ingredients}</p>
        )}

        <StepFields items={steps} onChange={handleStepsChange} />
        {errors.steps && <p className="text-sm text-red-600">{errors.steps}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Đang lưu..." : submitLabel}
        </button>
      </form>
    </>
  );
}
