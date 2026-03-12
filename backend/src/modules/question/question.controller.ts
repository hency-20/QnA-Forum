import { CustomRequest } from "@/types/CustomRequest";
import { errorResponse, successResponse } from "@/utils/response";
import { Request, Response } from "express";
import questionService from "./question.service";
import { io } from "@/server";

class QuestionController {
  async createQuestion(req: CustomRequest, res: Response) {
    try {
      const { title, description, tags } = req.body;
      const userId = req.user?.id;

      if (!userId) {
        return errorResponse(
          res,
          "Unauthorized user",
          "User not logged in",
          401
        );
      }

      const question = await questionService.createQuestion({
        title,
        description,
        tags,
        userId,
      });
      io.emit("new-question", question);

      successResponse(res, question, "Question Created Successfully");
    } catch (err) {
      errorResponse(res, err, "Something Went worng");
    }
  }

  async getAllQuestions(req: CustomRequest, res: Response) {
    try {
      const questions = await questionService.getAllQuestions();
      successResponse(res, questions, "Questions fetched successfully!");
    } catch (error) {
      errorResponse(res, error, "error in fetch questions");
    }
  }

  async getQuestionDetails(req: CustomRequest, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user?.id;

      if (!userId) {
        return errorResponse(
          res,
          "Unauthorized user",
          "User not logged in",
          401
        );
      }
      const question = await questionService.getQuestionDetails(id, userId);
      successResponse(res, question, "Question fetched successfully!");
    } catch (error) {
      errorResponse(res, error, "error in fetch question");
    }
  }

  async searchResult(req: Request, res: Response) {
    try {
      const query = req.query.q;

      if (typeof query !== "string") {
        return errorResponse(res, null, "Invalid query");
      }

      const result = await questionService.search(query);
     

      successResponse(res, result, "Question fetched successfully!");
    } catch (err) {
      errorResponse(res, err, "error in search question");
    }
  }
}

export default new QuestionController();
