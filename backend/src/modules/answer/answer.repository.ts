import sequelize from "@/config/dbConfig";
import db from "@/model";
import { BaseRepository } from "@/repository/base.repository";

class AnswerRepository extends BaseRepository<InstanceType<typeof db.Answer>> {
  constructor() {
    super(db.Answer);
  }

  async createAnswer(question_id: string, user_id: string, content: string) {
    return this.create({ question_id, user_id, content });
  }
}

export default new AnswerRepository();
