import express from "express";
import questionController from "@/modules/question/question.controller";
import { authenticate } from "@/middlewares/auth.middleware";
import { isUser } from "@/middlewares/user.middleware";

const router = express.Router();

router.post(
  "/addquestion",
  authenticate,
  isUser,
  questionController.createQuestion
);
router.get(
  "/questions",
  authenticate,
  isUser,
  questionController.getAllQuestions
);
router.get(
  "/questions/:id",
  authenticate,
  isUser,
  questionController.getQuestionDetails
);

export default router;
