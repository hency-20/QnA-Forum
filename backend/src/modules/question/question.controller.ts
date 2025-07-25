import { CustomRequest } from "@/types/CustomRequest";
import { errorResponse, successResponse } from "@/utils/response";
import { Request, Response } from "express";
import questionService from "./question.service";

class QuestionController {
  async createQuestion(req: CustomRequest, res: Response) {
    try {
      const { title, description, tags } = req.body;
      const userId = req.user?.id;

      if (!userId) {
        return;
      }

      const question = await questionService.createQuestion({
        title,
        description,
        tags,
        userId,
      });

      successResponse(res, question, "Question Created Successfully");
    } catch (err) {
      errorResponse(res, err, "Something Went worng");
    }
  }
}

export default new QuestionController();
