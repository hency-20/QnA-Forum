import db from "@/model";
import { BaseRepository } from "@/repository/base.repository";


class CommentRepository extends BaseRepository<InstanceType<typeof db.Comment>> {
  constructor() {
    super(db.Comment);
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