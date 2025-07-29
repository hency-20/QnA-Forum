import { CustomRequest } from "@/types/CustomRequest";
import { errorResponse, successResponse } from "@/utils/response";
import { Request, Response } from "express";
import voteService from "./vote.service";
class VoteController {
  async createVote(req: CustomRequest, res: Response) {
    try {
      const { votable_id, votable_type, vote_type } = req.body;
      const user_id = req.user?.id;
      console.log(votable_id, "vote id");
      

      if (!user_id) {
        return errorResponse(res, "Unauthorized", "User not logged in", 401);
      }

      const response = await voteService.createVote({
        user_id,
        votable_id,
        votable_type,
        vote_type,
      });

      successResponse(res, response, "Vote added successfully");
    } catch (err) {
      errorResponse(res, err, "Something Went worng");
    }
  }
}

export default new VoteController();
