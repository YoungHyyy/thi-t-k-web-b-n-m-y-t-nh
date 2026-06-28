const express = require('express');
const router = express.Router();
const controller = require('../controllers/chitietgiohang.controller');

router.get('/', controller.getAll);
router.get('/:MaChiTiet', controller.getById);
router.get('/giohang/:MaGioHang', controller.getByMaGioHang);
router.post('/', controller.create);
router.put('/:MaChiTiet', controller.update);
router.put('/giohang/:MaGioHang/sanpham/:MaSanPham', controller.updateSoLuong);
router.delete('/:MaChiTiet', controller.delete);
router.delete('/:MaGioHang/clear', controller.deleteByMaGioHang);

module.exports = router;
