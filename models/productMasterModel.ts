import mongoose, { Schema } from "mongoose";
import { asyncLocalStorage } from "../common";

export interface IProducts {
    name: string;
    description: string;
    price: number;
    image: string;
    categoryId: Schema.Types.ObjectId;
    brandName: string;
    rating: number; // e.g. 4.5
    stock: number; // quantity available
    createdAt: string;
    createdById: Schema.Types.ObjectId
}

const productSchema = new Schema({
    name: {
        type: String,
        required: [true, "product name is req"]
    },
    description: {
        type: String,
        required: [true, "product description is req"]
    },
    price: {
        type: Number,
        required: [true, "product price is req"]
    },
    image: {
        type: String
    },
    categoryId: {
        type: Schema.Types.ObjectId,
        ref: "categoryMaster",

    },
    brandName: {
        type: String,
        required: [true, "Brand Name is req"]
    },
    rating: {
        type: Number,
    },
    stock: {
        type: Number,
        required: [true, "product stock is req"]
    },
    createdAt: {
        type: Date,
        Default: Date.now
    },
    createdById: {
        type: Schema.Types.ObjectId,
        ref: "User"
    }

});

productSchema.pre("save", async function (next) {
    this.createdById = asyncLocalStorage.getStore().currentUser["_id"];
    next();
});

export const Products = mongoose.model("Products", productSchema);