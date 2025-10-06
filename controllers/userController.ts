import { Request, Response } from "express";
import { IUser, User } from "../models/userModel";
import { createToken } from "./authController";
const login = async (req: Request, res: Response) => {
    try {
        if (!req.body.email && !req.body.password) {
            return res.status(400).json({
                "message": "please enter email and password"
            });
        }

        const user = await User.findOne({ email: req.body.email, password: req.body.password });
        if (!user) {
            return res.status(400).json({
                "message": "no user found with email"
            });
        }
        const token = createToken(user);

        return res.status(200).json({
            "message": "logged in",
            "status": "success",
            "accessToken": token,
            "user": user
        });
    } catch (error) {
        console.error(error);
        return res.status(400).json({
            "message": error.message,
            "status": "fail"
        });
    }

}

const signUp = async (req: Request, res: Response) => {
    try {
        const user = await User.create(req.body);

        return res.status(201).json({
            "status": "success",
            "message": "user created",
            user: user
        })
    } catch (error) {
        console.error(error);
        return res.status(400).json({
            "status": "fail",
            "message": error.message,
        });
    }

}

const getUserById = async (req: Request, res: Response) => {
    try {
        const user = await User.findById(req.params.userId);
        return res.status(200).json({
            "status": "success",
            user: user
        })
    } catch (error) {
        console.error(error);
        return res.status(400).json({
            "status": "fail",
            "message": error.message
        });
    }
}

export { login, signUp, getUserById }