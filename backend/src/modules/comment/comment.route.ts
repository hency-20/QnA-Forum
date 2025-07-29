import express from "express";
import { authenticate } from "@/middlewares/auth.middleware";
import commentController from "./comment.controller";

const router = express.Router();

router.post("/addcomment", authenticate, commentController.createComment);

export default router;
