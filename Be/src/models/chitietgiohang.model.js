const db = require('../common/common');

const ChiTietGioHang = function (data) {
  this.MaChiTiet = data.MaChiTiet;
  this.MaGioHang = data.MaGioHang;
  this.MaSanPham = data.MaSanPham;
  this.SoLuong = data.SoLuong;
};

module.exports = ChiTietGioHang;

// 🔹 Lấy tất cả
ChiTietGioHang.getAll = (callback) => {
  const sql = 'SELECT * FROM ChiTietGioHang';
  db.query(sql, (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo ID
ChiTietGioHang.getById = (MaChiTiet, callback) => {
  const sql = 'SELECT * FROM ChiTietGioHang WHERE MaChiTiet = ?';
  db.query(sql, [MaChiTiet], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo MaGioHang
ChiTietGioHang.getByMaGioHang = (MaGioHang, callback) => {
  const sql = 'SELECT * FROM ChiTietGioHang WHERE MaGioHang = ?';
  db.query(sql, [MaGioHang], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Lấy theo MaGioHang và MaSanPham
ChiTietGioHang.getByGioHangAndSanPham = (MaGioHang, MaSanPham, callback) => {
  const sql =
    'SELECT * FROM ChiTietGioHang WHERE MaGioHang = ? AND MaSanPham = ?';
  db.query(sql, [MaGioHang, MaSanPham], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Thêm
ChiTietGioHang.create = (data, callback) => {
  const sql = 'INSERT INTO ChiTietGioHang SET ?';
  db.query(sql, [data], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật
ChiTietGioHang.update = (data, MaChiTiet, callback) => {
  const sql = 'UPDATE ChiTietGioHang SET ? WHERE MaChiTiet = ?';
  db.query(sql, [data, MaChiTiet], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Cập nhật số lượng theo MaGioHang và MaSanPham
ChiTietGioHang.updateSoLuong = (MaGioHang, MaSanPham, SoLuong, callback) => {
  const sql =
    'UPDATE ChiTietGioHang SET SoLuong = ? WHERE MaGioHang = ? AND MaSanPham = ?';
  db.query(sql, [SoLuong, MaGioHang, MaSanPham], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Xóa
ChiTietGioHang.delete = (MaChiTiet, callback) => {
  const sql = 'DELETE FROM ChiTietGioHang WHERE MaChiTiet  = ?';
  db.query(sql, [MaChiTiet], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};

// 🔹 Xóa theo MaGioHang
ChiTietGioHang.deleteByMaGioHang = (MaGioHang, callback) => {
  const sql = 'DELETE FROM ChiTietGioHang WHERE MaGioHang = ?';
  db.query(sql, [MaGioHang], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result);
  });
};
