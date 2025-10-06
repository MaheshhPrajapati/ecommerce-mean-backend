import { Categories } from "../models/categoryModel";
import { Request, Response } from "express";


const createCategory = async (req: Request, res: Response) => {
    try {
        const category = await Categories.create(req.body);
        return res.status(201).json({
            "message": "category created successfully",
            "products": category
        });
    } catch (error) {
        console.error("error while creating product", error.message);
        return res.status(400).json({
            "message": error.message
        });
    }
}

const getAllCategoriesPrime = async (req: Request, res: Response) => {
    try {
        const categories = await Categories.find({});
        return res.status(200).json({
            "categories": categories
        });
    } catch (error) {
        console.error("error while creating product", error.message);
        return res.status(400).json({
            "message": error.message
        });
    }
}

export {
    createCategory,
    getAllCategoriesPrime
}