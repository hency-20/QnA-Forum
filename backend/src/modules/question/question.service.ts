import sequelize from "@/config/dbConfig";
import { CreateQuestionInput } from "@/modules/question/question.type";
import questionRepository from "./question.repository";
import { Vote } from "@/model/Vote.model";
import { Answer } from "@/model/Answer.model";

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

  async getAllQuestions() {
    return questionRepository.listAllQuestions();
  }

  async getQuestionDetails(id: string, userId: string) {
    const question = await questionRepository.getQuestionDetails(id);

    if (!question) {
      return null;
    }

    const questionVotes = question.votes as Vote[] || [];
    const upQ = questionVotes.filter((v) => v.vote_type == "up").length;

    const downQ = questionVotes.filter((v) => v.vote_type == "down").length;
    question.setDataValue("upvotes", upQ);
    question.setDataValue("downvotes", downQ);

    const currentQVote = questionVotes.find((v) => v.user_id === userId);
    question.setDataValue("current_vote", currentQVote?.vote_type ?? null);

   ( question.answers as Answer[])?.forEach((answer) => {
      const answerVotes = answer.votes || [];
      const upQ = answerVotes.filter((v) => v.vote_type == "up").length;
      const downQ = answerVotes.filter((v) => v.vote_type == "down").length;
      answer.setDataValue("upvotes", upQ);
      answer.setDataValue("downvotes", downQ);

      const currentQVote = answerVotes.find((v) => v.user_id === userId);
      answer.setDataValue("current_vote", currentQVote?.vote_type ?? null);
    });

    return question;
  }
}

export default new QuestionService();
