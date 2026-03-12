import sequelize from "@/config/dbConfig";
import db from "@/model";
import { BaseRepository } from "@/repository/base.repository";
import { Transaction } from "sequelize";

class QuestionRepository extends BaseRepository<
  InstanceType<typeof db.Question>
> {
  constructor() {
    super(db.Question);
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
    const tagRepo = new BaseRepository<InstanceType<typeof db.Tag>>(db.Tag);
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
          model: db.User,
          attributes: ["id", "name"],
        },
        {
          model: db.Answer,
          attributes: { exclude: ["updatedAt", "deletedAt"] },
          include: [
            {
              model: db.User,
              attributes: ["id", "name"],
            },
            {
              model: db.Comment,
              attributes: { exclude: ["updatedAt", "deletedAt"] },
              where: { comment_type: "answer" },
              required: false,
            },
            {
              model: db.Vote,
              attributes: { exclude: ["updatedAt", "deletedAt"] },
              required: false,
            },
          ],
        },
        {
          model: db.Comment,
          attributes: { exclude: ["updatedAt", "deletedAt"] },
          where: {
            comment_type: "question",
          },
          required: false,
        },
        {
          model: db.Tag,
          attributes: { exclude: ["updatedAt", "deletedAt"] },
          through: { attributes: [] },
        },
        {
          model: db.Vote,
          attributes: { exclude: ["updatedAt", "deletedAt"] },
          required: false,
        },
      ],
    });
  }
}

export default new QuestionRepository();
