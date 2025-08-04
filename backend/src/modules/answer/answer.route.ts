import express from "express";
import { authenticate } from "@/middlewares/auth.middleware";
import answerController from "./answer.controller";
import { isUser } from "@/middlewares/user.middleware";

const router = express.Router();

router.post("/addanswer", authenticate, isUser, answerController.createAnswer);

export default router;
