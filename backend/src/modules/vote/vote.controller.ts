import { CustomRequest } from "@/types/CustomRequest";
import { errorResponse, successResponse } from "@/utils/response";
import { Request, Response } from "express";
import voteService from "./vote.service";
import db from "@/model";
import { io } from "@/server";
import { Vote } from "@/model/Vote.model";
class VoteController {
  async createVote(req: CustomRequest, res: Response) {
    try {
      const { votable_id, votable_type, vote_type } = req.body;
      const user_id = req.user?.id;

      if (!user_id) {
        return errorResponse(res, "Unauthorized", "User not logged in", 401);
      }

      const response = await voteService.createVote({
        user_id,
        votable_id,
        votable_type,
        vote_type,
      });

      const model = votable_type === "question" ? db.Question : db.Answer;

      const votable = await model.findByPk(votable_id, {
        include: [db.Vote],
      });

       const votes = votable?.votes as Vote[] || [];

    const upvotes = votes.filter((v) => v.vote_type === "up").length;
    const downvotes = votes.filter((v) => v.vote_type === "down").length;
    const currentVote = votes.find((v) => v.user_id === user_id);

    const payload = {
      id: votable_id,
      votable_type,
      upvotes,
      downvotes,
      current_vote: currentVote?.vote_type ?? null,
    };

    io.to(`${votable_type}-${votable_id}`).emit("vote-update", payload);

      successResponse(res, response, "Vote added successfully");
    } catch (err) {
      errorResponse(res, err, "Something Went worng");
    }
  }
}

export default new VoteController();
