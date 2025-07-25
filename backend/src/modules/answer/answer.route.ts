import express from "express";
import questionController from "@/modules/question/question.controller";
import { authenticate } from "@/middlewares/auth.middleware";


const router = express.Router();

router.post("/addanswer",authenticate, questionController.createQuestion);


export default router;
