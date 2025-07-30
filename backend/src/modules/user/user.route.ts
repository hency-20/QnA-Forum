import express from "express";
import { authenticate } from "@/middlewares/auth.middleware";
import userController from "./user.controller";
import upload from "@/middlewares/upload";

const router = express.Router();
router.get("/profile", authenticate, userController.getUser);
router.put("/edit", authenticate,upload.single('img'), userController.updateProfile);

export default router;
