import express, { Request, Response } from "express";
import { createProduct, getAllProductsByCategoryPrime, getAllProductsPrime, getProductById, updateProduct } from "./controllers/productsController";
import { getUserById, login, signUp } from "./controllers/userController";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { createCategory, getAllCategoriesPrime } from "./controllers/categoryController";
import { verifyToken } from "./controllers/authController";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(cors());

const baseUrl = "/api/v1";

dotenv.config({ path: './config.env' });

mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("connected to mongoDB"))
    .catch((err) => console.log("err connecting to mongoDB", err));

process.on("unhandledRejection", (err: any) => {
    console.error("name: ", err.name, "msg: ", err.message);
    process.exit(1);
});

process.on("uncaughtException", (err: any) => {
    console.error("name: ", err.name, "msg: ", err.message);
    process.exit(1);
});

app.post(`${baseUrl}/account/login`, login);
app.post(`${baseUrl}/account/signUp`, signUp);

app.use(verifyToken);
//products
app.get(`${baseUrl}/user/me/:userId`, getUserById);
app.get(`${baseUrl}/products/prime`, getAllProductsPrime);
app.get(`${baseUrl}/products/getAllProductsByCategoryId/:categoryId`, getAllProductsByCategoryPrime);
app.get(`${baseUrl}/products/getProductById/:productId`, getProductById);
app.post(`${baseUrl}/products/createProduct`, createProduct);
app.patch(`${baseUrl}/products/updateProduct/:productId`, updateProduct);

//categories
app.post(`${baseUrl}/category/createCategory`, createCategory);
app.get(`${baseUrl}/category/prime`, getAllCategoriesPrime)

app.listen(8000, (req: Request, res: Response) => {
    console.log("server started at 8000");
});