import { CustomRequest } from "@/types/CustomRequest";
import { errorResponse, successResponse } from "@/utils/response";
import { Response } from "express";
import commentService from "./comment.service";

class CommentController {
  async createComment(req: CustomRequest, res: Response) {
    try {
      const { comment_id, comment_type, content } = req.body;
      const user_id = req.user?.id;

      if (!user_id) {
        return errorResponse(res, "Unauthorized", "User not logged in", 401);
      }

      const comment = await commentService.addComment({
        user_id,
        comment_id,
        comment_type,
        content,
      });
      return successResponse(res, comment, "Comment added successfully");
    } catch (error) {
      errorResponse(res, error, "Internal server error");
    }
  }
}
export default new CommentController();
