import express from "express";

let configViewEngine = (app) => {
    // Cấu hình thư mục chứa file tĩnh (hình ảnh, css)
    app.use(express.static("./src/public"));
    
    // Cấu hình bộ máy hiển thị là EJS
    app.set("view engine", "ejs");
    
    // Chỉ định thư mục chứa các file giao diện .ejs
    app.set("views", "./src/views");
}

module.exports = configViewEngine;