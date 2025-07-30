import sequelize from "@/config/dbConfig";
import { Question } from "@/model/Question.model";
import { Tag } from "@/model/Tags.model";
import { BaseRepository } from "@/repository/base.repository";
import { ModelStatic, Sequelize, Transaction } from "sequelize";

const QuestionModel = sequelize.models.Question as ModelStatic<Question>;
const TagModel = sequelize.models.Tag as ModelStatic<Tag>;

class QuestionRepository extends BaseRepository<Question> {
  constructor() {
    super(QuestionModel);
  }

  async createQuestion(
    title: string,
    description: string,
    user_id: string,
    tagNames: string[],
    transaction: Transaction
  ) {
    const question = await this.create(
      { title, description, user_id },
      { transaction }
    );
    const tagRepo = new BaseRepository<Tag>(TagModel);
    const existingTags = await tagRepo.findAll({
      where: { name: tagNames },
      transaction,
    });

    const existingTagNames = existingTags.map((tag) => tag.name);

    const newTagNames = tagNames.filter(
      (tag) => !existingTagNames.includes(tag)
    );
    const newTags = await Promise.all(
      newTagNames.map((name) => tagRepo.create({ name }, { transaction }))
    );

    const allTags = [...existingTags, ...newTags];

    await question.$set("tags", allTags, { transaction });

    return question;
  }

  async listAllQuestions() {
    return this.findAll({
      include: [
        {
          model: sequelize.models.Tag,
          attributes: ["id", "name"],
          through: {
            attributes: [],
          },
        },
      ],
      order: [["created_at", "DESC"]],
    });
  }

  async getQuestionDetails(id: string) {
    return this.findByPk(id, {
      attributes: { exclude: ["updatedAt", "deletedAt"] },
      include: [
        {
          model: sequelize.models.User,
          attributes: ["id", "name"],
        },
        {
          model: sequelize.models.Answer,
          attributes: { exclude: ["updatedAt", "deletedAt"] },
          include: [
            {
              model: sequelize.models.User,
              attributes: ["id", "name"],
            },
            {
              model: sequelize.models.Comment,
              attributes: { exclude: ["updatedAt", "deletedAt"] },
              where: { comment_type: "answer" },
              required: false,
            },
            {
              model: sequelize.models.Vote,
              attributes: { exclude: ["updatedAt", "deletedAt"] },
              required: false,
            },
          ],
        },
        {
          model: sequelize.models.Comment,
          attributes: { exclude: ["updatedAt", "deletedAt"] },
          where: {
            comment_type: "question",
          },
          required: false,
        },
        {
          model: sequelize.models.Tag,
          attributes: { exclude: ["updatedAt", "deletedAt"] },
          through: { attributes: [] },
        },
        {
          model: sequelize.models.Vote,
          attributes: { exclude: ["updatedAt", "deletedAt"] },
          required: false,
        },
      ],
    });

    
  }
}

export default new QuestionRepository();
