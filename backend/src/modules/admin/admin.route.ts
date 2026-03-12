import { isAdmin } from "@/middlewares/admin.middleware";
import { authenticate } from "@/middlewares/auth.middleware";
import express from "express";
import adminController from "./admin.controller";

const router = express.Router();
router.get("/admin", authenticate, isAdmin, adminController.getDashboardData);
router.get("/all-users", authenticate, isAdmin, adminController.getAllUsers);
router.patch("/block/:id", authenticate, isAdmin, adminController.blockUser);

export default router;
