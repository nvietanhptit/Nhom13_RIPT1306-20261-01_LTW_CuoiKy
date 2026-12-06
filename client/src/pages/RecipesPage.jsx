// import { useState } from "react";
// import { X } from "lucide-react";
// import useFetch from "../hooks/useFetch";
// import useDebounce from "../hooks/useDebounce";
// import RecipeCard from "../components/recipe/RecipeCard";
// import Pagination from "../components/common/Pagination";
// import { DIFFICULTY_LABELS } from "../utils/constants";

// const PAGE_SIZE = 8;

// export default function RecipesPage() {
//   const { data: categoryData } = useFetch("/categories");
//   const categories = categoryData?.categories || [];

//   const [page, setPage] = useState(1);
//   const [searchInput, setSearchInput] = useState("");
//   const [category, setCategory] = useState("");
//   const [difficulty, setDifficulty] = useState("");
//   const [maxCookTimeInput, setMaxCookTimeInput] = useState("");
//   const [ingredientsInput, setIngredientsInput] = useState("");

//   const debouncedSearch = useDebounce(searchInput);
//   const debouncedMaxCookTime = useDebounce(maxCookTimeInput);
//   const debouncedIngredients = useDebounce(ingredientsInput);

//   const isIngredientMode = debouncedIngredients.trim().length > 0;
//   const otherFiltersDisabled = ingredientsInput.trim().length > 0;

//   const buildUrl = () => {
//     if (isIngredientMode) {
//       const params = new URLSearchParams({
//         ingredients: debouncedIngredients.trim(),
//         page: String(page),
//         limit: String(PAGE_SIZE),
//       });
//       return `/recipes/search-by-ingredients?${params.toString()}`;
//     }

//     const params = new URLSearchParams({
//       page: String(page),
//       limit: String(PAGE_SIZE),
//     });
//     if (debouncedSearch.trim()) params.set("search", debouncedSearch.trim());
//     if (category) params.set("category", category);
//     if (difficulty) params.set("difficulty", difficulty);
//     if (debouncedMaxCookTime) params.set("maxCookTime", debouncedMaxCookTime);
//     return `/recipes?${params.toString()}`;
//   };

//   const { data, loading, error } = useFetch(buildUrl());

//   const handleSearchChange = (e) => {
//     setSearchInput(e.target.value);
//     setPage(1);
//   };

//   const handleCategoryChange = (e) => {
//     setCategory(e.target.value);
//     setPage(1);
//   };

//   const handleDifficultyChange = (e) => {
//     setDifficulty(e.target.value);
//     setPage(1);
//   };

//   const handleMaxCookTimeChange = (e) => {
//     setMaxCookTimeInput(e.target.value.replace(/-/g, ""));
//     setPage(1);
//   };

//   const handleIngredientsChange = (e) => {
//     setIngredientsInput(e.target.value);
//     setPage(1);
//   };

//   const clearFilters = () => {
//     setSearchInput("");
//     setCategory("");
//     setDifficulty("");
//     setMaxCookTimeInput("");
//     setIngredientsInput("");
//     setPage(1);
//   };

//   const hasAnyFilter =
//     searchInput ||
//     category ||
//     difficulty ||
//     maxCookTimeInput ||
//     ingredientsInput;

//   const handlePageChange = (nextPage) => {
//     setPage(nextPage);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <section className="mx-auto max-w-6xl px-4 py-10">
//       <h1 className="mb-6 text-2xl font-bold text-stone-800">
//         Khám phá công thức
//       </h1>

//       <div className="mb-6 space-y-4 rounded-lg border border-stone-200 bg-white p-4 shadow-sm">
//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
//           <input
//             value={searchInput}
//             onChange={handleSearchChange}
//             disabled={otherFiltersDisabled}
//             placeholder="Tìm theo tên món..."
//             className="rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 disabled:bg-stone-100"
//           />

//           <select
//             value={category}
//             onChange={handleCategoryChange}
//             disabled={otherFiltersDisabled}
//             className="rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 disabled:bg-stone-100"
//           >
//             <option value="">Tất cả loại món</option>
//             {categories.map((cat) => (
//               <option key={cat._id} value={cat._id}>
//                 {cat.name}
//               </option>
//             ))}
//           </select>

//           <select
//             value={difficulty}
//             onChange={handleDifficultyChange}
//             disabled={otherFiltersDisabled}
//             className="rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 disabled:bg-stone-100"
//           >
//             <option value="">Mọi độ khó</option>
//             {Object.entries(DIFFICULTY_LABELS).map(([value, label]) => (
//               <option key={value} value={value}>
//                 {label}
//               </option>
//             ))}
//           </select>

//           <input
//             type="number"
//             min="1"
//             value={maxCookTimeInput}
//             onChange={handleMaxCookTimeChange}
//             disabled={otherFiltersDisabled}
//             placeholder="Nấu tối đa (phút)"
//             className="rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 disabled:bg-stone-100"
//           />
//         </div>

//         <div>
//           <input
//             value={ingredientsInput}
//             onChange={handleIngredientsChange}
//             placeholder="Hoặc tìm theo nguyên liệu đang có, cách nhau bằng dấu phẩy. Ví dụ: hành lá, cà chua"
//             className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
//           />
//         </div>

//         {hasAnyFilter && (
//           <button
//             type="button"
//             onClick={clearFilters}
//             className="flex items-center gap-1 text-sm font-medium text-stone-600 hover:text-red-600"
//           >
//             <X size={14} aria-hidden="true" />
//             Xóa bộ lọc
//           </button>
//         )}
//       </div>

//       {loading && (
//         <p className="text-center text-stone-500">Đang tải công thức...</p>
//       )}

//       {!loading && error && (
//         <p role="alert" className="text-center text-red-600">
//           {error}
//         </p>
//       )}

//       {!loading && !error && data?.recipes.length === 0 && (
//         <p className="text-center text-stone-500">
//           Không tìm thấy công thức nào phù hợp
//         </p>
//       )}

//       {!loading && !error && data?.recipes.length > 0 && (
//         <>
//           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//             {data.recipes.map((recipe) => (
//               <RecipeCard key={recipe._id} recipe={recipe} />
//             ))}
//           </div>

//           <Pagination
//             page={data.pagination.page}
//             totalPages={data.pagination.totalPages}
//             onPageChange={handlePageChange}
//           />
//         </>
//       )}
//     </section>
//   );
// }
