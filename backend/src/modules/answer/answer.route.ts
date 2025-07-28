import express from "express";
import { authenticate } from "@/middlewares/auth.middleware";
import answerController from "./answer.controller";


const router = express.Router();

router.post("/addanswer",authenticate, answerController.createAnswer);


export default router;
