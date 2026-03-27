import dotenv from "dotenv";
dotenv.config({ path: ".env" });
import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { z } from "zod";
import cors from "cors";
import { ContentModel, LinkModel, UserModel } from "./db.js";
import { userMiddleware } from "./middleware.js";
import { random } from "./utils.js";
const app = express();
app.use(express.json());
app.use(cors());
const PORT = 3000;
const JWT_USER_SECRET = process.env.JWT_SECRET;
app.post('/api/v1/signup', async (req, res) => {
    // zod validation & hash password
    const requiredBody = z.object({
        username: z.string().min(3).max(25),
        password: z.string().min(3).max(25),
    });
    const parsedDataWithSuccess = requiredBody.safeParse(req.body);
    if (!parsedDataWithSuccess.success) {
        return res.json({
            message: "Incorrect format"
        });
    }
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 5);
    await UserModel.create({
        username: username,
        password: hashedPassword
    });
    res.json({
        message: 'User signed up successfully'
    });
});
app.post('/api/v1/signin', async (req, res) => {
    const { username, password } = req.body;
    const user = await UserModel.findOne({
        username
    });
    if (!user) {
        return res.status(403).json({
            message: 'User does not exist'
        });
    }
    if (!user.password) {
        throw new Error("Password not set");
    }
    const matchPassword = await bcrypt.compare(password, user.password);
    if (matchPassword) {
        if (!JWT_USER_SECRET) {
            throw new Error("JWT_SECRET is not defined");
        }
        const token = jwt.sign({
            id: user._id
        }, JWT_USER_SECRET);
        res.json({
            token: token
        });
    }
    else {
        return res.status(403).json({
            message: 'Incorrect credentials'
        });
    }
});
app.post('/api/v1/content', userMiddleware, async (req, res) => {
    const link = req.body.link;
    const type = req.body.type;
    const title = req.body.title;
    await ContentModel.create({
        title,
        link,
        type,
        // @ts-ignore
        userId: req.userId,
        tags: []
    });
    res.json({
        message: 'content added'
    });
});
app.get('/api/v1/content', userMiddleware, async (req, res) => {
    // @ts-ignore
    const userId = req.userId;
    const content = await ContentModel.find({
        userId: userId
    }).populate("userId", "username");
    res.json({
        content
    });
});
app.delete('/api/v1/content', userMiddleware, async (req, res) => {
    const contentId = req.body.contentId;
    await ContentModel.deleteMany({
        _id: contentId,
        // @ts-ignore
        userId: req.userId
    });
    res.json({
        message: 'Deleted successfully'
    });
});
app.post('/api/v1/brain/share', userMiddleware, async (req, res) => {
    const { share } = req.body;
    if (share) {
        const existingLink = await LinkModel.findOne({
            // @ts-ignore
            userId: req.userId
        });
        if (existingLink) {
            return res.json({
                hash: existingLink
            });
        }
        const hash = random(10);
        const link = await LinkModel.create({
            // @ts-ignore
            userId: req.userId,
            hash: hash
        });
        return res.json({
            message: hash
        });
    }
    else {
        await LinkModel.deleteOne({
            // @ts-ignore
            userId: req.userId
        });
        res.json({
            message: "Removed Link"
        });
    }
});
app.get('/api/v1/brain/:shareLink', async (req, res) => {
    const hash = req.params.shareLink;
    const link = await LinkModel.findOne({
        hash,
    });
    if (!link) {
        return res.status(411).json({
            message: "Incorrect input"
        });
    }
    const content = await ContentModel.find({
        userId: link.userId
    });
    const user = await UserModel.findOne({
        _id: link.userId
    });
    res.json({
        username: user?.username,
        content: content
    });
});
async function main() {
    const mongoUrl = process.env.MONGO_URL;
    if (!mongoUrl) {
        throw new Error("Mongo url is not defined");
    }
    await mongoose.connect(mongoUrl);
    app.listen(PORT, () => {
        console.log(`server is running on port ${PORT}`);
    });
}
main();
//# sourceMappingURL=index.js.map