import mongoose from "mongoose";

export interface IUser {
    username: string;
    email: string;
    age: number;
    password: string;
    createdAt: Date;
}

const userSchema = new mongoose.Schema<IUser>({
    username: {
        type: String,
        required: [true, "username is req"]
    },
    email: {
        type: String,
        required: [true, "email is req"],
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: [true, "password is req"]
    },
    age: {
        type: Number,
        min: 18,
        max: 100
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export const User = mongoose.model("User", userSchema);
