import sequelize from "@/config/dbConfig";
import { CreateQuestionInput } from "@/modules/question/question.type";
import questionRepository from "./question.repository";

class QuestionService {
  async createQuestion(data: CreateQuestionInput) {
    const transaction = await sequelize.transaction();
    try {
      const question = await questionRepository.createQuestion(
        data.title,
        data.description,
        data.userId,
        data.tags,
        transaction
      );

      await transaction.commit();
      return question;
    } catch (err) {
      await transaction.rollback();
      throw err;
    }
  }

  async getAllQuestions(){
    return questionRepository.listAllQuestions();
  }

  async getQuestionDetails(id: string){
    return questionRepository.getQuestionDetails(id);
  }
}

export default new QuestionService();
