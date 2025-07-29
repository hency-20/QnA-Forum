import express from "express";

import { authenticate } from "@/middlewares/auth.middleware";
import voteController from "./vote.controller";

const router = express.Router();

router.post("/vote", authenticate, voteController.createVote);

export default router;
