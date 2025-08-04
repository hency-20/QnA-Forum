import express from "express";
import { authenticate } from "@/middlewares/auth.middleware";
import commentController from "./comment.controller";
import { isUser } from "@/middlewares/user.middleware";

const router = express.Router();

router.post(
  "/addcomment",
  authenticate,
  isUser,
  commentController.createComment
);

export default router;
