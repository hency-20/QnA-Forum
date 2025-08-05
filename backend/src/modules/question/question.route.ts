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
  questionController.getAllQuestions
);
router.get(
  "/questions/:id",
  authenticate,
  questionController.getQuestionDetails
);

router.get("/search", authenticate, isUser, questionController.searchResult);

export default router;
