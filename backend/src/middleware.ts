import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken"
import dotenv from "dotenv";
dotenv.config({ path: ".env" });

const JWT_USER_SECRET = process.env.JWT_SECRET;


// export const userMiddleware = (req: Request, res: Response,
//     next: NextFunction ) => {
//         const header = req.headers["authorization"];
//         if(!JWT_USER_SECRET) {
//             return res.status(500).json({ message: "JWT_USER_SECRET is not defined" });
//         }

//         if(!header || typeof header !== "string") {
//             return res.status(403).json({
//                 message: 'You are not logged in'
//             });
//         }

//         // Support both raw token and "Bearer <token>".
//         const token = header.startsWith("Bearer ") ? header.slice("Bearer ".length) : header;

//         try {
//             const decoded = jwt.verify(token, JWT_USER_SECRET);
//             // @ts-ignore
//             req.userId = decoded.id;
//             next();
//         } catch {
//             return res.status(403).json({
//                 message: 'You are not logged in'
//             });
//         }
//     }

export const userMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers["authorization"];

    if(!JWT_USER_SECRET) {
        return res.status(500).json({ message: "JWT_USER_SECRET is not defined" });
    }

    if(!header || typeof header !== "string") {
        return res.status(403).json({ message: "You are not logged in" });
    }

    const token = header.startsWith("Bearer ") ? header.slice("Bearer ".length) : header;

    try {
        const decoded = jwt.verify(token, JWT_USER_SECRET);
        // @ts-ignore
        req.userId = decoded.id;
        return next();
    } catch {
        return res.status(403).json({ message: "You are not logged in" });
    }
};