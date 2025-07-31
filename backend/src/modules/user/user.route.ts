import express from "express";
import { authenticate } from "@/middlewares/auth.middleware";
import userController from "./user.controller";
import upload from "@/middlewares/upload";

const router = express.Router();
router.get("/profile", authenticate, userController.getUser);
router.put("/edit", authenticate,upload.single('img_url'), userController.updateProfile);
router.patch("/close/:id", authenticate, userController.closeQuestion);
router.get("/my-questions", authenticate, userController.getMyQuestions);

export default router;
