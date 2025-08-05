import { CustomRequest } from "@/types/CustomRequest";
import { errorResponse, successResponse } from "@/utils/response";
import { Response } from "express";
import commentService from "./comment.service";
import { io } from "@/server";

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

      const room = `${comment_type}-${comment_id}`;
      io.to(room).emit("new-comment", comment);
      return successResponse(res, comment, "Comment added successfully");
    } catch (error) {
      errorResponse(res, error, "Internal server error");
    }
  }
}
export default new CommentController();
