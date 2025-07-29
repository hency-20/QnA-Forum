import commentRepository from "./comment.repository";
import { Comment } from "./comment.type";

class CommentService {
  async addComment(data: Comment) {
    const comment = await commentRepository.createComment(
      data.user_id,
      data.comment_id,
      data.comment_type,
      data.content
    );

    return comment;
  }
}

export default new CommentService();
