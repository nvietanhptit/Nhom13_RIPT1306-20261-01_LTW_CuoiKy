import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx";
import HomePage from "../pages/HomePage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import RegisterPage from "../pages/RegisterPage.jsx";
import NotFoundPage from "../pages/NotFoundPage.jsx";
import ProtectedRoute from "../components/common/ProtectedRoute.jsx";
import ProfilePage from "../pages/ProfilePage.jsx";
import AdminPage from "../pages/AdminPage.jsx";
import AdminRecipesPage from "../pages/admin/AdminRecipesPage.jsx";
import AdminUsersPage from "../pages/admin/AdminUsersPage.jsx";
import CreateRecipePage from "../pages/CreateRecipePage.jsx";
import RecipeDetailPage from "../pages/RecipeDetailPage.jsx";
import MyRecipesPage from "../pages/MyRecipesPage.jsx";
import EditRecipePage from "../pages/EditRecipePage.jsx";
import FavoritesPage from "../pages/FavoritesPage.jsx";
import MealPlanPage from "../pages/MealPlanPage.jsx";
import ShoppingListPage from "../pages/ShoppingListPage.jsx";
import AdminCategoriesPage from "../pages/admin/AdminCategoriesPage.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route
          path="recipes"
          element={
            <Navigate to={{ pathname: "/", hash: "#explore" }} replace />
          }
        />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="recipes/:id" element={<RecipeDetailPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<ProfilePage />} />
          <Route path="recipes/new" element={<CreateRecipePage />} />
          <Route path="recipes/mine" element={<MyRecipesPage />} />
          <Route path="recipes/:id/edit" element={<EditRecipePage />} />
          <Route path="favorites" element={<FavoritesPage />} />
          <Route path="meal-plan" element={<MealPlanPage />} />
          <Route path="shopping-list" element={<ShoppingListPage />} />
        </Route>

        <Route element={<ProtectedRoute roles={["admin"]} />}>
          <Route path="admin" element={<AdminPage />} />
          <Route path="admin/recipes" element={<AdminRecipesPage />} />
          <Route path="admin/users" element={<AdminUsersPage />} />
          <Route path="admin/categories" element={<AdminCategoriesPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
