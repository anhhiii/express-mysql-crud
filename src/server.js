import express from "express";
import bodyParser from "body-parser";
import viewEngine from "./config/viewEngine";
import initWebRoutes from './routes/web';
import connectDB from './config/configdb';
require('dotenv').config();

let app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

viewEngine(app);
initWebRoutes(app);
connectDB(); // Kết nối tới MongoDB

let port = process.env.PORT || 8088;
app.listen(port, () => {
    console.log("Server đang chạy tại port: " + port);
});