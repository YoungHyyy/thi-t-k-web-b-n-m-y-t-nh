const express = require("express");
const db = require("./src/common/common.js");
const multer = require("multer");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// 🔥 Cho phép truy cập ảnh (QUAN TRỌNG)
app.use("/uploads", express.static("uploads"));

// ================== CẤU HÌNH UPLOAD ==================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // lưu vào folder uploads
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

// 🔥 Validate file
const upload = multer({
  storage: storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // max 2MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Chỉ cho phép file ảnh!"));
    }
  },
});

// ================== API ==================

// Test server
app.get("/", (req, res) => {
  res.send("Server Node.js đang chạy 🚀");
});

// 🔥 API upload ảnh
app.post("/upload", upload.single("image"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Không có file!" });
    }

    const fileName = req.file.filename;

    res.json({
      message: "Upload thành công",
      imageUrl: `http://localhost:${PORT}/uploads/${fileName}`,
    });
  } catch (err) {
    res.status(500).json({ message: "Upload thất bại" });
  }
});
// Route test
app.get("/", (req, res) => {
  res.send("Server Node.js đang chạy 🚀");
});

const sanPhamRoute = require("./src/routers/sanpham.router.js");
app.use("/api/sanpham", sanPhamRoute);

// Auth route
const authRoute = require("./src/routers/auth.route.js");
app.use("/api/auth", authRoute);
// API mẫu
app.get("/api/test", (req, res) => {
  res.send("hello api");
});
//danh muc
const danhMucRoute = require("./src/routers/danhmuc.route");
app.use("/api/danhmuc", danhMucRoute);

// Người dùng
const nguoiDungRoute = require("./src/routers/nguoidung.route");
app.use("/api/nguoidung", nguoiDungRoute);

// Thương hiệu
const thuongHieuRoute = require("./src/routers/thuonghieu.route");
app.use("/api/thuonghieu", thuongHieuRoute);

// Cấu hình
const cauHinhRoute = require("./src/routers/cauhinh.route");
app.use("/api/cauhinh", cauHinhRoute);

// Giỏ hàng
const gioHangRoute = require("./src/routers/giohang.route");
app.use("/api/giohang", gioHangRoute);

// Chi tiết giỏ hàng
const chiTietGioHangRoute = require("./src/routers/chitietgiohang.route");
app.use("/api/chitietgiohang", chiTietGioHangRoute);

// Đơn hàng
const donHangRoute = require("./src/routers/donhang.route");
app.use("/api/donhang", donHangRoute);

// Chi tiết đơn hàng
const chiTietDonHangRoute = require("./src/routers/chitietdonhang.route");
app.use("/api/chitietdonhang", chiTietDonHangRoute);

// Khuyến mãi
const khuyenMaiRoute = require("./src/routers/khuyenmai.route");
app.use("/api/khuyenmai", khuyenMaiRoute);

// Sản phẩm khuyến mãi
const sanPhamKhuyenMaiRoute = require("./src/routers/sanpham_khuyenmai.route");
app.use("/api/sanpham_khuyenmai", sanPhamKhuyenMaiRoute);

// Đánh giá
const danhGiaRoute = require("./src/routers/danhgia.route");
app.use("/api/danhgia", danhGiaRoute);

// Start server
app.listen(PORT, () => {
  console.log(`Server chạy tại http://localhost:${PORT}`);
});
