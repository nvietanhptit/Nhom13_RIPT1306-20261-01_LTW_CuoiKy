import { Link } from "react-router-dom";
import { ClipboardList, Tag, Users } from "lucide-react";
import TopRatedRecipes from "../components/admin/TopRatedRecipes";

const adminLinks = [
  {
    to: "/admin/recipes",
    icon: ClipboardList,
    title: "Duyệt công thức",
    description: "Xem và xử lý công thức chờ duyệt",
  },
  {
    to: "/admin/users",
    icon: Users,
    title: "Quản lý tài khoản",
    description: "Khóa hoặc mở khóa người dùng",
  },
  {
    to: "/admin/categories",
    icon: Tag,
    title: "Quản lý loại món",
    description: "Thêm, sửa, xóa loại món",
  },
];

export default function AdminPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-2xl font-bold text-green-800">Khu quản trị</h1>
      <p className="mt-2 text-stone-600">Chọn mục bạn muốn quản lý.</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {adminLinks.map(({ to, icon: Icon, title, description }) => (
          <Link
            key={to}
            to={to}
            className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
          >
            <Icon className="text-green-700" aria-hidden="true" />
            <div>
              <p className="font-medium text-stone-800">{title}</p>
              <p className="text-sm text-stone-500">{description}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <TopRatedRecipes />
      </div>
    </section>
  );
}
