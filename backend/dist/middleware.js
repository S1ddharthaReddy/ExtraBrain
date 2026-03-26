import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config({ path: ".env" });
const JWT_USER_SECRET = process.env.JWT_SECRET;
export const userMiddleware = (req, res, next) => {
    const header = req.headers["authorization"];
    if (!JWT_USER_SECRET) {
        throw new Error("JWT_USER_SECRET is not defined");
    }
    const decoded = jwt.verify(header, JWT_USER_SECRET);
    if (decoded) {
        // @ts-ignore
        req.userId = decoded.id;
        next();
    }
    else {
        res.status(403).json({
            message: 'You are not logged in'
        });
    }
};
//# sourceMappingURL=middleware.js.map