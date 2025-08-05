import sequelize from "@/config/dbConfig";
import { CreateQuestionInput } from "@/modules/question/question.type";
import questionRepository from "./question.repository";
import { Vote } from "@/model/Vote.model";
import { Answer } from "@/model/Answer.model";
import { Op } from "sequelize";
import db from "@/model";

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

    const questionVotes = (question.votes as Vote[]) || [];
    const upQ = questionVotes.filter((v) => v.vote_type == "up").length;

    const downQ = questionVotes.filter((v) => v.vote_type == "down").length;
    question.setDataValue("upvotes", upQ);
    question.setDataValue("downvotes", downQ);

    const currentQVote = questionVotes.find((v) => v.user_id === userId);
    question.setDataValue("current_vote", currentQVote?.vote_type ?? null);

    (question.answers as Answer[])?.forEach((answer) => {
      const answerVotes = answer.votes || [];
      const upA = answerVotes.filter((v) => v.vote_type == "up").length;
      const downA = answerVotes.filter((v) => v.vote_type == "down").length;
      answer.setDataValue("upvotes", upA);
      answer.setDataValue("downvotes", downA);

      const currentQVote = answerVotes.find((v) => v.user_id === userId);
      answer.setDataValue("current_vote", currentQVote?.vote_type ?? null);
    });

    return question;
  }

  async search(query: string | undefined) {
    if (!query) return [];

    return await questionRepository.findAll({
      where: {
        [Op.or]: [
          { title: { [Op.iLike]: `%${query}%` } },
          { description: { [Op.iLike]: `%${query}%` } },
        ],
      },
      include: [
        {
          model: db.Tag,
          where: {
            name: { [Op.iLike]: `%${query}%` },
          },
          required: false,
        },
      ],
    });
  }
}

export default new QuestionService();
