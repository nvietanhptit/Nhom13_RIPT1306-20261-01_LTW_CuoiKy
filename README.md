# RecipeHub – Nền tảng chia sẻ công thức nấu ăn

Bài tập lớn cuối kỳ môn Lập trình Web – Đề 3: Sổ tay công thức nấu ăn.

Ứng dụng web full-stack cho phép cộng đồng chia sẻ công thức nấu ăn, tìm món theo nguyên liệu đang có, đánh giá, lưu món yêu thích, lập thực đơn 7 ngày và tự tạo danh sách đi chợ.

- Nhóm: `<MãNhóm>`
- Thành viên: `<Họ tên – Mã sinh viên>` (điền đủ 4 thành viên)

## Công nghệ sử dụng

| Phần | Công nghệ |
|------|-----------|
| Frontend | React + Vite, JavaScript ES6+, React Router, Redux Toolkit, Context API, Axios, Tailwind CSS, Lucide React |
| Backend | Node.js, Express 5, Mongoose, JWT, bcryptjs, express-validator, Multer, dotenv |
| Cơ sở dữ liệu | MongoDB (MongoDB Atlas hoặc MongoDB cài trên máy) |

## Chức năng theo vai trò

**Khách (chưa đăng nhập)**
- Xem trang chủ, danh sách và chi tiết công thức, xem đánh giá và bình luận
- Tìm theo tên món; lọc theo loại món, thời gian nấu, độ khó
- Tìm theo nhiều nguyên liệu (món khớp nhiều nguyên liệu nhất hiện trước)

**Thành viên**
- Đăng ký, đăng nhập, đăng xuất
- Đăng, sửa, xóa công thức của mình (nguyên liệu và các bước thêm/bớt động, upload ảnh có xem trước)
- Đánh giá 1–5 sao kèm bình luận (mỗi người một lần cho mỗi món)
- Lưu và bỏ lưu món yêu thích
- Lập thực đơn tuần (7 ngày × 3 bữa), tự tạo danh sách đi chợ gộp nguyên liệu, đánh dấu đã mua

**Admin**
- Duyệt hoặc từ chối công thức mới
- Ẩn hoặc hiện bình luận vi phạm
- Quản lý loại món (thêm, sửa, xóa)
- Khóa hoặc mở khóa tài khoản
- Xem danh sách món được đánh giá cao nhất

## Yêu cầu cài đặt

- Node.js phiên bản 20 trở lên
- Một cơ sở dữ liệu MongoDB: tài khoản MongoDB Atlas (miễn phí) hoặc MongoDB chạy trên máy
- Git

## Hướng dẫn cài đặt và chạy

### 1. Tải mã nguồn

```bash
git clone https://github.com/nvietanhptit/RecipeHub_LTW_CuoiKy.git
cd RecipeHub_LTW_CuoiKy
```

### 2. Chạy server

```bash
cd server
npm install
```

Tạo file `.env` từ file mẫu rồi điền giá trị của bạn:

```bash
# Windows PowerShell
Copy-Item .env.example .env

# macOS / Linux
cp .env.example .env
```

Các biến trong `server/.env`:

| Biến | Ý nghĩa | Ví dụ |
|------|---------|-------|
| `PORT` | Cổng chạy server | `5000` |
| `MONGODB_URI` | Chuỗi kết nối MongoDB (tên database là `recipehub`) | `mongodb+srv://...` |
| `JWT_SECRET` | Chuỗi bí mật ký token, đặt dài và ngẫu nhiên | (tự đặt) |
| `JWT_EXPIRES_IN` | Thời hạn token | `1d` |

Nạp dữ liệu mẫu **theo đúng thứ tự** (xem mục Dữ liệu mẫu bên dưới), rồi chạy server:

```bash
npm run seed:users
npm run seed:categories
npm run seed:recipes
npm run dev
```

Server chạy tại `http://localhost:5000`.

### 3. Chạy client

Mở một cửa sổ terminal khác:

```bash
cd client
npm install
```

Tạo file `.env` từ file mẫu:

```bash
# Windows PowerShell
Copy-Item .env.example .env

# macOS / Linux
cp .env.example .env
```

Biến trong `client/.env`:

| Biến | Ý nghĩa | Giá trị mặc định |
|------|---------|------------------|
| `VITE_API_URL` | Địa chỉ API của server | `http://localhost:5000/api` |

Chạy client:

```bash
npm run dev
```

Mở trình duyệt tại địa chỉ Vite in ra (thường là `http://localhost:5173`).

## Dữ liệu mẫu (seed)

Chạy các lệnh trong thư mục `server`, **theo thứ tự**:

| Thứ tự | Lệnh | Tác dụng |
|--------|------|----------|
| 1 | `npm run seed:users` | Tạo 2 tài khoản demo (admin và user). Tài khoản đã có thì bỏ qua |
| 2 | `npm run seed:categories` | Tạo các loại món mẫu |
| 3 | `npm run seed:recipes` | Tạo 12 công thức mẫu (10 đã duyệt, 2 đang chờ duyệt) |

**Cảnh báo:** `npm run seed:recipes` **xóa toàn bộ công thức hiện có** (kèm đánh giá, món yêu thích và thực đơn) trước khi nạp lại dữ liệu mẫu. Không chạy lệnh này trên cơ sở dữ liệu đang chứa dữ liệu thật cần giữ.

## Tài khoản demo

| Vai trò | Email | Mật khẩu |
|---------|-------|----------|
| Admin | `admin.demo@recipehub.com` | `Demo@1234` |
| Thành viên | `user.demo@recipehub.com` | `Demo@1234` |
| Khách | Không cần đăng nhập | – |

Các tài khoản trên được tạo bởi lệnh `npm run seed:users`.

## Cấu trúc thư mục

```
RecipeHub_LTW_CuoiKy/
├── client/                     # Giao diện React + Vite
│   └── src/
│       ├── api/                # axiosInstance (tự gắn token)
│       ├── components/         # Component tái sử dụng (admin, common, home, layout, mealplan, recipe)
│       ├── hooks/              # Custom hook (useFetch, useDebounce, useFavorite, useLocalStorage, useAuth)
│       ├── layouts/            # Bố cục chung (MainLayout)
│       ├── pages/              # Các trang
│       ├── routes/             # Khai báo route (AppRoutes)
│       ├── store/              # Redux Toolkit (thực đơn tuần)
│       └── utils/              # Hàm tiện ích, hằng số
└── server/                     # API Node.js + Express
    └── src/
        ├── controllers/        # Nhận request, trả response
        ├── services/           # Xử lý nghiệp vụ
        ├── models/             # Mongoose schema
        ├── routes/             # Khai báo endpoint
        ├── middlewares/        # protect, authorize, validate, xử lý lỗi
        ├── validators/         # Kiểm tra dữ liệu đầu vào
        ├── utils/              # Tiện ích (ApiError...)
        └── seeds/              # Script nạp dữ liệu mẫu
```

## Quản lý state

- **Context API:** trạng thái đăng nhập (người dùng hiện tại, đăng nhập, đăng xuất).
- **Redux Toolkit:** nghiệp vụ thực đơn tuần (lấy, thêm món, xóa món), dùng chung giữa trang Thực đơn, trang chi tiết công thức và trang Danh sách đi chợ.

## Bảo mật

- Mật khẩu được mã hóa bằng bcrypt; API không bao giờ trả mật khẩu.
- Đăng nhập bằng JWT có thời hạn, payload chỉ chứa mã người dùng; vai trò được đọc từ cơ sở dữ liệu ở mỗi request.
- Phân quyền kiểm tra bằng middleware ở server (không chỉ ẩn nút trên giao diện). Người dùng chỉ sửa và xóa được công thức của mình.
- Secret và chuỗi kết nối nằm trong file `.env`, không đưa lên Git.

## Tài liệu

Danh sách API chi tiết, sơ đồ kiến trúc, sơ đồ cơ sở dữ liệu và ma trận phân quyền nằm trong báo cáo PDF của nhóm.
