import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { IUser } from "../models/userModel";
import { asyncLocalStorage } from "../common";


const createToken = (user: IUser) => {
    return jwt.sign({ user: user }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
}

const verifyToken = async (req: Request, res: Response, next: NextFunction) => {

    if (!req.headers.authorizations) {
        return res.status(400).json({
            "message": "No JWT Token Found"
        });
    }

    const token = req.headers.authorizations.split(" ")[1];
    const data = jwt.verify(token, process.env.JWT_SECRET);
    asyncLocalStorage.run({ currentUser: data.user }, () => {
        next();
    });

}

export { createToken, verifyToken }