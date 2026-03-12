import express from "express";
import authRoutes from "@/modules/auth/auth.route";
import questionRoutes from "@/modules/question/question.route";
import answerRoutes from "@/modules/answer/answer.route";
import commentRoutes from "@/modules/comment/comment.route";
import voteRoutes from "@/modules/vote/vote.route";
import userRoutes from "@/modules/user/user.route";
import adminRoutes from "@/modules/admin/admin.route"
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();
app.use(cookieParser());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use("/api", authRoutes);
app.use("/api", questionRoutes);
app.use("/api", answerRoutes);
app.use("/api", commentRoutes);
app.use("/api", voteRoutes);
app.use("/api", userRoutes);
app.use("/api", adminRoutes);

export default app;
