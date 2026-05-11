# Express MongoDB CRUD Application 🚀

Dự án này là một ứng dụng quản lý dữ liệu (CRUD) cơ bản được xây dựng bằng **Node.js**, **Express**, và **MongoDB**. Đây là một ví dụ minh họa cho kiến trúc MVC (Model-View-Controller) sử dụng EJS làm View Engine.

## 🌟 Tính năng chính

- **Create**: Thêm người dùng mới thông qua form.
- **Read**: Hiển thị danh sách người dùng từ MongoDB.
- **Update**: Chỉnh sửa thông tin người dùng hiện có.
- **Delete**: Xóa người dùng khỏi hệ thống.
- **MVC Architecture**: Cấu trúc mã nguồn rõ ràng, dễ bảo trì.

## 🛠 Công nghệ sử dụng

- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **View Engine**: EJS (Embedded JavaScript)
- **Transpiler**: Babel (cho phép sử dụng cú pháp ES6+)
- **Middleware**: Body-parser, Dotenv

## 📂 Cấu trúc thư mục

```text
├── src/
│   ├── config/       # Cấu hình Database & View Engine
│   ├── controllers/  # Xử lý logic điều hướng
│   ├── models/       # Định nghĩa Schema MongoDB
│   ├── public/       # File tĩnh (CSS, JS, Images)
│   ├── routes/       # Khai báo các tuyến đường (web.js)
│   ├── views/        # Các file giao diện .ejs
│   └── server.js     # Điểm bắt đầu của ứng dụng
├── .babelrc          # Cấu hình Babel
├── .env              # Biến môi trường
└── package.json      # Danh sách dependencies & scripts
```

## ⚙️ Hướng dẫn cài đặt

## ⚙️ Hướng dẫn cài đặt và khởi chạy

### 1. Yêu cầu hệ thống
- **Node.js**: Phiên bản 16.x trở lên.
- **MongoDB**: Đã cài đặt MongoDB Community Server hoặc có tài khoản MongoDB Atlas.

### 2. Cài đặt chi tiết

**Bước 1: Clone dự án hoặc tải về máy.**

**Bước 2: Cài đặt tất cả thư viện cần thiết.**
Mở terminal tại thư mục gốc và chạy:
```bash
npm install
```

*Hoặc nếu bạn muốn cài đặt thủ công từng thư viện quan trọng:*
```bash
# Thư viện chính
npm install express mongoose ejs dotenv body-parser bcryptjs

# Thư viện hỗ trợ lập trình (DevDependencies)
npm install --save-dev @babel/core @babel/node @babel/preset-env nodemon
```

**Bước 3: Cấu hình biến môi trường.**
Tạo file `.env` tại thư mục gốc và copy nội dung sau:
```env
PORT=8088
NODE_ENV=development
# Thay thế bằng chuỗi kết nối của bạn (Ví dụ: mongodb://localhost:27017/my_database)
MONGO_URI=mongodb://localhost:27017/express-crud
```

### 3. Khởi chạy ứng dụng

**Chế độ phát triển (với Nodemon & Babel):**
```bash
npm start
```

**Lưu ý:** 
- Đảm bảo dịch vụ MongoDB đã được khởi động (`mongod`).
- Sau khi chạy, truy cập `http://localhost:8088` để kiểm tra.
- Nếu gặp lỗi về Babel, hãy kiểm tra file `.babelrc` đã có trong thư mục gốc chưa.

## 🔗 Các Routes chính

| Method | Route | Mô tả |
| :--- | :--- | :--- |
| GET | `/` | Trang chủ |
| GET | `/crud` | Trang tạo người dùng mới |
| POST | `/post-crud` | Xử lý thêm người dùng |
| GET | `/get-crud` | Xem danh sách người dùng |
| GET | `/edit-crud` | Trang chỉnh sửa thông tin |
| POST | `/put-crud` | Xử lý cập nhật thông tin |
| GET | `/delete-crud`| Xử lý xóa người dùng |

## 📝 Thông tin dự án
- Dự án được phát triển bởi **anhhiii**.
- Mục tiêu: Thực hành kiến thức về Express và MongoDB.