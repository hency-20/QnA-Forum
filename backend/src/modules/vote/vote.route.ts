import express from "express";
import { authenticate } from "@/middlewares/auth.middleware";
import voteController from "./vote.controller";
import { isUser } from "@/middlewares/user.middleware";

const router = express.Router();

router.post("/vote", authenticate, isUser, voteController.createVote);

export default router;
