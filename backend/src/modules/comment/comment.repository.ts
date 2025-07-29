import sequelize from "@/config/dbConfig";
import { Comment } from "@/model/Comment.model";
import { BaseRepository } from "@/repository/base.repository";
import { ModelStatic } from "sequelize";

const CommentModel = sequelize.models.Comment as ModelStatic<Comment>;
class CommentRepository extends BaseRepository<Comment> {
  constructor() {
    super(CommentModel);
  }

  async createComment(
    user_id: string,
    comment_id: string,
    comment_type: "question" | "answer",
    content: string
  ) {
    return this.create({ user_id, comment_id, comment_type, content });
  }
}


export default new CommentRepository();