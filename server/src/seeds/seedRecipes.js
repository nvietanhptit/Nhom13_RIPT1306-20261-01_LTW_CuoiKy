import "dotenv/config";
import mongoose from "mongoose";
import User from "../models/User.js";
import Category from "../models/Category.js";
import Recipe from "../models/Recipe.js";
import Review from "../models/Review.js";
import Favorite from "../models/Favorite.js";
import MealPlan from "../models/MealPlan.js";
import { SEED_IMAGES } from "./seedImageMap.js";

const run = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Đã kết nối MongoDB");

  const author = await User.findOne({ email: "user.demo@recipehub.com" });
  if (!author) {
    throw new Error(
      "Không tìm thấy user user.demo@recipehub.com, hãy chạy npm run seed:users trước",
    );
  }

  const mainCourse = await Category.findOne({ name: "Món chính" });
  const soup = await Category.findOne({ name: "Món canh" });
  const appetizer = await Category.findOne({ name: "Món khai vị" });
  const vegetarian = await Category.findOne({ name: "Món chay" });
  const dessert = await Category.findOne({ name: "Tráng miệng" });
  const drink = await Category.findOne({ name: "Đồ uống" });

  if (!mainCourse || !soup || !appetizer || !vegetarian || !dessert || !drink) {
    throw new Error(
      "Chưa đủ categories, hãy chạy npm run seed:categories trước",
    );
  }

  await Promise.all([
    Recipe.deleteMany({}),
    Review.deleteMany({}),
    Favorite.deleteMany({}),
    MealPlan.deleteMany({}),
  ]);
  console.log("Đã xóa recipes cũ");

  const recipes = [
    {
      name: "Trứng chiên",
      description: "Món ăn đơn giản, nhanh gọn cho bữa cơm hàng ngày",
      category: mainCourse._id,
      cookTime: 10,
      difficulty: "easy",
      servings: 2,
      ingredients: [
        { name: "Trứng gà", quantity: "3", unit: "quả" },
        { name: "Hành lá", quantity: "2", unit: "nhánh" },
        { name: "Muối", quantity: "0.5", unit: "thìa cà phê" },
      ],
      steps: [
        { order: 1, content: "Đập trứng ra bát, thêm muối và hành lá cắt nhỏ" },
        { order: 2, content: "Đánh tan trứng" },
        {
          order: 3,
          content: "Đổ trứng vào chảo dầu nóng, chiên 2 mặt vàng đều",
        },
      ],
      author: author._id,
      status: "approved",
    },
    {
      name: "Canh chua cá lóc",
      description: "Canh chua đặc trưng miền Tây Nam Bộ",
      category: soup._id,
      cookTime: 40,
      difficulty: "medium",
      servings: 4,
      ingredients: [
        { name: "Cá lóc", quantity: "500", unit: "gram" },
        { name: "Me chua", quantity: "50", unit: "gram" },
        { name: "Dứa", quantity: "0.5", unit: "quả" },
        { name: "Cà chua", quantity: "2", unit: "quả" },
        { name: "Giá đỗ", quantity: "100", unit: "gram" },
      ],
      steps: [
        { order: 1, content: "Sơ chế cá, cắt khúc vừa ăn" },
        { order: 2, content: "Nấu nước me chua, cho cà chua, dứa vào đun sôi" },
        { order: 3, content: "Cho cá vào nấu chín, nêm nếm vừa ăn" },
        { order: 4, content: "Thêm giá đỗ, tắt bếp" },
      ],
      author: author._id,
      status: "approved",
    },
    {
      name: "Thịt kho tàu",
      description: "Món kho truyền thống ngày Tết",
      category: mainCourse._id,
      cookTime: 60,
      difficulty: "medium",
      servings: 4,
      ingredients: [
        { name: "Thịt ba chỉ", quantity: "500", unit: "gram" },
        { name: "Trứng vịt", quantity: "4", unit: "quả" },
        { name: "Nước dừa", quantity: "1", unit: "lít" },
        { name: "Nước mắm", quantity: "3", unit: "thìa canh" },
      ],
      steps: [
        { order: 1, content: "Thịt cắt miếng vuông, ướp với nước mắm" },
        { order: 2, content: "Luộc trứng, bóc vỏ" },
        { order: 3, content: "Kho thịt với nước dừa đến khi mềm" },
        { order: 4, content: "Cho trứng vào, kho thêm 15 phút" },
      ],
      author: author._id,
      status: "pending",
    },
    {
      name: "Gà rang gừng",
      description: "Món mặn đậm vị, ăn cùng cơm trắng",
      category: mainCourse._id,
      cookTime: 35,
      difficulty: "easy",
      servings: 3,
      ingredients: [
        { name: "Thịt gà", quantity: "500", unit: "gram" },
        { name: "Gừng", quantity: "1", unit: "củ" },
        { name: "Nước mắm", quantity: "2", unit: "thìa canh" },
        { name: "Đường", quantity: "1", unit: "thìa canh" },
      ],
      steps: [
        { order: 1, content: "Gà chặt miếng vừa ăn, ướp với nước mắm, đường" },
        { order: 2, content: "Gừng thái sợi" },
        { order: 3, content: "Phi thơm gừng, cho gà vào rang săn" },
        { order: 4, content: "Rang đến khi gà vàng đều, nước sốt sánh lại" },
      ],
      author: author._id,
      status: "approved",
    },
    {
      name: "Canh bí đỏ nấu tôm",
      description: "Canh thanh mát, dễ nấu, hợp mùa hè",
      category: soup._id,
      cookTime: 25,
      difficulty: "easy",
      servings: 4,
      ingredients: [
        { name: "Bí đỏ", quantity: "300", unit: "gram" },
        { name: "Tôm tươi", quantity: "150", unit: "gram" },
        { name: "Hành tím", quantity: "1", unit: "củ" },
        { name: "Hành lá", quantity: "2", unit: "nhánh" },
      ],
      steps: [
        { order: 1, content: "Bí đỏ gọt vỏ, cắt miếng nhỏ" },
        { order: 2, content: "Tôm bóc vỏ, băm nhỏ, phi thơm hành tím" },
        { order: 3, content: "Cho bí đỏ vào xào sơ, đổ nước nấu đến khi mềm" },
        { order: 4, content: "Nêm nếm vừa ăn, rắc hành lá" },
      ],
      author: author._id,
      status: "approved",
    },
    {
      name: "Gỏi cuốn tôm thịt",
      description: "Món khai vị nhẹ nhàng, không cần nấu nhiều",
      category: appetizer._id,
      cookTime: 30,
      difficulty: "medium",
      servings: 4,
      ingredients: [
        { name: "Bánh tráng", quantity: "10", unit: "cái" },
        { name: "Tôm", quantity: "200", unit: "gram" },
        { name: "Thịt ba chỉ", quantity: "200", unit: "gram" },
        { name: "Bún tươi", quantity: "200", unit: "gram" },
        { name: "Rau sống", quantity: "1", unit: "bó" },
      ],
      steps: [
        { order: 1, content: "Luộc chín tôm và thịt, thái lát mỏng" },
        { order: 2, content: "Nhúng bánh tráng qua nước cho mềm" },
        {
          order: 3,
          content:
            "Xếp rau sống, bún, tôm, thịt lên bánh tráng và cuốn chặt tay",
        },
        {
          order: 4,
          content: "Chấm cùng nước mắm chua ngọt hoặc tương đậu phộng",
        },
      ],
      author: author._id,
      status: "approved",
    },
    {
      name: "Chả giò chiên giòn",
      description: "Món khai vị quen thuộc trong mâm cỗ Việt",
      category: appetizer._id,
      cookTime: 45,
      difficulty: "medium",
      servings: 4,
      ingredients: [
        { name: "Thịt heo xay", quantity: "300", unit: "gram" },
        { name: "Miến", quantity: "50", unit: "gram" },
        { name: "Mộc nhĩ", quantity: "30", unit: "gram" },
        { name: "Bánh đa nem", quantity: "20", unit: "cái" },
        { name: "Cà rốt", quantity: "1", unit: "củ" },
      ],
      steps: [
        { order: 1, content: "Ngâm miến và mộc nhĩ cho mềm, thái nhỏ" },
        {
          order: 2,
          content: "Trộn đều thịt xay với miến, mộc nhĩ, cà rốt bào sợi",
        },
        { order: 3, content: "Cuốn nhân vào bánh đa nem" },
        { order: 4, content: "Chiên ngập dầu đến khi vàng giòn" },
      ],
      author: author._id,
      status: "approved",
    },
    {
      name: "Đậu hũ sốt cà chua",
      description: "Món chay đơn giản, giàu đạm thực vật",
      category: vegetarian._id,
      cookTime: 20,
      difficulty: "easy",
      servings: 2,
      ingredients: [
        { name: "Đậu hũ", quantity: "2", unit: "bìa" },
        { name: "Cà chua", quantity: "3", unit: "quả" },
        { name: "Hành lá", quantity: "1", unit: "nhánh" },
        { name: "Dầu ăn", quantity: "2", unit: "thìa canh" },
      ],
      steps: [
        { order: 1, content: "Đậu hũ cắt miếng vuông, chiên vàng các mặt" },
        { order: 2, content: "Cà chua băm nhuyễn, phi thơm rồi xào thành sốt" },
        { order: 3, content: "Cho đậu hũ vào đảo cùng sốt cà chua" },
        { order: 4, content: "Nêm nếm vừa ăn, rắc hành lá" },
      ],
      author: author._id,
      status: "approved",
    },
    {
      name: "Rau củ xào chay",
      description: "Món chay nhanh gọn, nhiều màu sắc",
      category: vegetarian._id,
      cookTime: 15,
      difficulty: "easy",
      servings: 3,
      ingredients: [
        { name: "Súp lơ xanh", quantity: "150", unit: "gram" },
        { name: "Cà rốt", quantity: "1", unit: "củ" },
        { name: "Nấm đông cô", quantity: "100", unit: "gram" },
        { name: "Tỏi", quantity: "2", unit: "tép" },
      ],
      steps: [
        { order: 1, content: "Sơ chế rau củ, cắt vừa ăn" },
        { order: 2, content: "Phi thơm tỏi" },
        { order: 3, content: "Cho rau củ cứng vào xào trước, sau đó đến nấm" },
        { order: 4, content: "Nêm nếm vừa ăn, xào thêm 2 phút rồi tắt bếp" },
      ],
      author: author._id,
      status: "approved",
    },
    {
      name: "Chè đậu xanh nước cốt dừa",
      description: "Món tráng miệng mát lạnh, dễ làm",
      category: dessert._id,
      cookTime: 50,
      difficulty: "medium",
      servings: 4,
      ingredients: [
        { name: "Đậu xanh cà vỏ", quantity: "200", unit: "gram" },
        { name: "Đường", quantity: "100", unit: "gram" },
        { name: "Nước cốt dừa", quantity: "200", unit: "ml" },
        { name: "Lá dứa", quantity: "2", unit: "lá" },
      ],
      steps: [
        { order: 1, content: "Ngâm đậu xanh 2 tiếng cho mềm" },
        { order: 2, content: "Nấu đậu xanh với lá dứa đến khi chín nhừ" },
        { order: 3, content: "Cho đường vào khuấy tan" },
        { order: 4, content: "Múc chè ra chén, chan nước cốt dừa lên trên" },
      ],
      author: author._id,
      status: "approved",
    },
    {
      name: "Bánh flan",
      description: "Món tráng miệng mềm mịn, vị caramel đặc trưng",
      category: dessert._id,
      cookTime: 60,
      difficulty: "hard",
      servings: 6,
      ingredients: [
        { name: "Trứng gà", quantity: "4", unit: "quả" },
        { name: "Sữa tươi", quantity: "500", unit: "ml" },
        { name: "Đường", quantity: "150", unit: "gram" },
        { name: "Vani", quantity: "1", unit: "ống" },
      ],
      steps: [
        { order: 1, content: "Thắng đường làm caramel, đổ vào khuôn" },
        { order: 2, content: "Đánh tan trứng với sữa và vani, lọc qua rây" },
        { order: 3, content: "Đổ hỗn hợp trứng sữa vào khuôn đã có caramel" },
        { order: 4, content: "Hấp cách thủy khoảng 30 phút đến khi chín" },
      ],
      author: author._id,
      status: "pending",
    },
    {
      name: "Sinh tố bơ",
      description: "Đồ uống béo ngậy, bổ dưỡng",
      category: drink._id,
      cookTime: 10,
      difficulty: "easy",
      servings: 2,
      ingredients: [
        { name: "Bơ sáp", quantity: "1", unit: "quả" },
        { name: "Sữa đặc", quantity: "3", unit: "thìa canh" },
        { name: "Sữa tươi", quantity: "200", unit: "ml" },
        { name: "Đá viên", quantity: "100", unit: "gram" },
      ],
      steps: [
        { order: 1, content: "Bơ bỏ hạt, lấy phần thịt" },
        { order: 2, content: "Cho bơ, sữa đặc, sữa tươi, đá vào máy xay" },
        { order: 3, content: "Xay nhuyễn mịn" },
        { order: 4, content: "Rót ra ly, dùng ngay" },
      ],
      author: author._id,
      status: "approved",
    },
  ];

  await Recipe.insertMany(
    recipes.map((recipe) => ({
      ...recipe,
      image: SEED_IMAGES[recipe.name] || "",
    })),
  );
  console.log(`Đã thêm ${recipes.length} recipes mẫu`);

  await mongoose.disconnect();
  process.exit(0);
};

run().catch((err) => {
  console.error("Lỗi khi seed:", err);
  process.exit(1);
});
