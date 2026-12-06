import "dotenv/config";
import mongoose from "mongoose";
import User from "../models/User.js";

const DEMO_USERS = [
  {
    name: "Quản trị viên",
    email: "admin.demo@recipehub.com",
    password: "Demo@1234",
    role: "admin",
  },
  {
    name: "Người dùng demo",
    email: "user.demo@recipehub.com",
    password: "Demo@1234",
    role: "user",
  },
];

const seedUsers = async () => {
  await mongoose.connect(process.env.MONGODB_URI);

  for (const demo of DEMO_USERS) {
    const exists = await User.findOne({ email: demo.email });
    if (exists) {
      console.log(`Đã có sẵn: ${demo.email} (bỏ qua)`);
      continue;
    }
    await User.create(demo);
    console.log(`Đã tạo ${demo.role}: ${demo.email}`);
  }
};

seedUsers()
  .catch((error) => {
    console.error("Seed users thất bại:", error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
