import { Products } from "../models/productMasterModel";
import { Request, Response } from "express";


const getAllProductsPrime = async (req, res) => {
    try {
        const products = await Products.find({});
        if (!products) {
            return res.status(400).json({
                "message": "product not found with this ID"
            });
        }
        return res.status(200).json({
            "products": products
        });
    } catch (error) {
        console.error("error while fetching products", error.message);
        return res.status(400).json({
            "message": error.message
        });
    }
}

const getAllProductsByCategoryPrime = async (req, res) => {
    try {
        const products = await Products.find({ category: req.body.categoryId });
        if (!products) {
            return res.status(400).json({
                "message": "product not found with this ID"
            });
        }
        return res.status(200).json({
            "products": products
        });
    } catch (error) {
        console.error("error while creating product", error.message);
        return res.status(400).json({
            "message": error.message
        });
    }
}

const getProductById = async (req, res) => {
    try {
        const product = await Products.findById(req.productId);
        if (!product) {
            return res.status(400).json({
                "message": "product not found with this ID"
            });
        }
        return res.status(200).json({
            "products": product
        });

    } catch (error) {
        console.error("error while creating product", error.message);
        return res.status(400).json({
            "message": error.message
        });
    }
}

const createProduct = async (req: Request, res: Response) => {
    try {
        const product = await Products.create(req.body);

        return res.status(201).json({
            "message": "product created successfully",
            "products": product
        });
    } catch (error) {
        console.error("error while creating product", error.message);
        return res.status(400).json({
            "message": error.message
        });
    }
}

const updateProduct = async (req: Request, res: Response) => {
    try {
        const product = await Products.create(req.body);

        return res.status(201).json({
            "message": "product created successfully",
            "products": product
        });
    } catch (error) {
        
    }
}

export {
    getAllProductsPrime,
    getAllProductsByCategoryPrime,
    getProductById,
    createProduct,
    updateProduct
};