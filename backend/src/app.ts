import express from "express";
import authRoutes from "@/modules/auth/auth.route";
import questionRoutes from "@/modules/question/question.route";
import answerRoutes from "@/modules/answer/answer.route"
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();
app.use(cookieParser());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use("/api", authRoutes);
app.use("/api", questionRoutes);
app.use("/api", answerRoutes);

export default app;
