import express from "express";
import questionController from "@/modules/question/question.controller";
import { authenticate } from "@/middlewares/auth.middleware";


const router = express.Router();

router.post("/addquestion",authenticate, questionController.createQuestion);
router.get("/questions", authenticate, questionController.getAllQuestions);
router.get("/questions/:id", authenticate, questionController.getQuestionDetails)


export default router;
