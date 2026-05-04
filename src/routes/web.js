import express from "express";
import homeController from "../controllers/homeController";

let router = express.Router();

let initWebRoutes = (app) => {
    // Trang chủ
    router.get('/', homeController.getHomePage);
    router.get('/home', homeController.getHomePage);

    // Chức năng CRUD
    router.get('/crud', homeController.getCRUD); // Trang form thêm mới
    router.post('/post-crud', homeController.postCRUD); // Xử lý thêm mới
    
    router.get('/get-crud', homeController.getFindAllCrud); // Trang danh sách
    
    router.get('/edit-crud', homeController.getEditCRUD); // Trang form sửa
    router.post('/put-crud', homeController.putCRUD); // Xử lý cập nhật[cite: 1]
    
    router.get('/delete-crud', homeController.deleteCRUD); // Xử lý xóa[cite: 1]

    return app.use("/", router);
}

module.exports = initWebRoutes;