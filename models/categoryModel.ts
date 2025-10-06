import mongoose, { Schema } from "mongoose";
import { asyncLocalStorage } from "../common";

export interface ICategories {
    name: string;
    description: string;
    image: string;
    parentCategoryId: Schema.Types.ObjectId;
    createdAt: string;
    createdById: Schema.Types.ObjectId;
}

const categorySchema = new Schema({
    name: {
        type: String,
        required: [true, "product name is req"]
    },
    description: {
        type: String,
        required: [true, "product description is req"]
    },
    image: {
        type: String
    },
    parentCategoryId: {
        type: Schema.Types.ObjectId,
        ref: "categoryMaster",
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

categorySchema.pre("save", async function(next) {
    this.createdById = asyncLocalStorage.getStore()?.currentUser?.["_id"];
    next();
})

export const Categories = mongoose.model("Categories", categorySchema);

