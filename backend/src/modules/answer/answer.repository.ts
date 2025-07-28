import sequelize from "@/config/dbConfig";
import db from "@/config/dbConfig";
import { Answer } from "@/model/Answer.model";
import { BaseRepository } from "@/repository/base.repository";
import { ModelStatic } from "sequelize";

const AnswerModel = sequelize.models.Answer as ModelStatic<Answer>;
class AnswerRepository extends BaseRepository<Answer> {
  constructor() {
    super(AnswerModel);
  }

  async createAnswer(
    question_id: string,
    user_id: string,
    content: string){
    return this.create({question_id,user_id,content})
  }
  
}

export default new AnswerRepository();