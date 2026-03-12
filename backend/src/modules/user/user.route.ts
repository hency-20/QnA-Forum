import express from "express";
import { authenticate } from "@/middlewares/auth.middleware";
import userController from "./user.controller";
import upload from "@/middlewares/upload";
import { isUser } from "@/middlewares/user.middleware";

const router = express.Router();
router.get("/profile", authenticate,isUser, userController.getUser);
router.put("/edit", authenticate,isUser,upload.single('img_url'), userController.updateProfile);
router.patch("/close/:id", authenticate,isUser, userController.closeQuestion);
router.get("/my-questions", authenticate,isUser, userController.getMyQuestions);
router.get("/states", authenticate, isUser, userController.getDashboardStates);


export default router;
