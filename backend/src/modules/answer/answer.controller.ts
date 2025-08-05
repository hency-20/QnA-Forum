import { CustomRequest } from "@/types/CustomRequest";
import { Request, Response } from "express";
import answerService from "./answer.service";
import { errorResponse, successResponse } from "@/utils/response";
import { io } from "@/server";
import { Answer } from "@/model/Answer.model";
import db from "@/model";

class AnswerController {
  async createAnswer(req: CustomRequest, res: Response) {
    try {
      const { question_id, content } = req.body;
      const userId = req.user?.id;

      if (!userId) {
        return errorResponse(res, "Unauthorized", "User not logged in", 401);
      }
      const answer = await answerService.addAnswer({
        question_id,
        userId,
        content,
      });

      const fullAnswer = (await db.Answer.findByPk(answer.id, {
        include: [
          { model: db.User, attributes: ["id", "name"] },
          {
            model: db.Comment,
            attributes: { exclude: ["updatedAt", "deletedAt"] },
            where: { comment_type: "answer" },
            required: false,
          },
          {
            model: db.Vote,
            attributes: { exclude: ["updatedAt", "deletedAt"] },
            required: false,
          },
        ],
      })) as Answer | null;

      const votes = fullAnswer?.votes || [];

      const upvotes = votes.filter((v) => v.vote_type === "up").length;
      const downvotes = votes.filter((v) => v.vote_type === "down").length;
      const currentVote = votes.find((v) => v.user_id === userId);
      console.log("current users vote:", currentVote);
      

      fullAnswer?.setDataValue("upvotes", upvotes);
      fullAnswer?.setDataValue("downvotes", downvotes);
      fullAnswer?.setDataValue("current_vote", currentVote?.vote_type ?? null);

      io.to(`question-${question_id}`).emit("new-answer", fullAnswer);
      successResponse(res, answer, "answer added successfully!");
    } catch (error) {
      errorResponse(res, error, "Internal server error");
    }
  }
}
export default new AnswerController();
