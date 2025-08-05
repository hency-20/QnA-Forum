// import sequelize from "@/config/dbConfig";
import userRepository from "./user.repository";

import db from "@/model";

class UserRepository {
  async getProfile(userId: string) {
    const user = await userRepository.findByPk(userId, {
      include: [
        
        { model: db.Profile, attributes: ["bio", "img_url"] },
      ],
       attributes: { exclude: ["updatedAt", "deletedAt"] }
    });

    return user;
  }

  async updateProfile(data: typeof db.Profile) {
    const user = await userRepository.findByPk(data.user_id);
    if (!user) {
      return { msg: "User not found" };
    }

    user.name = data.name;
    await user.save();

    let profile = await db.Profile.findOne({
      where: { user_id: user.id },
    });
    if (!profile) {
      profile = await db.Profile.create({
        user_id: user.id,
        bio: data.bio,
        img_url: data.img_url,
      });
    } else {
      await profile.update({ bio: data.bio, img_url: data.img_url });
    }
  }

  async closeQuestion(userId: string, question_id: string){
    const question = await db.Question.findByPk(question_id);

    if(!question){
       throw new Error("Question not found")
    }
    if(question.user_id !== userId ){
      throw new Error("Not authorized");
    }
    if(question.is_closed){
      throw new Error("Already closed");
    }

    await question.update({is_closed: true});
    
  }

  async getMyQuestions(user_id: string){
    return await db.Question.findAll({
      where: {user_id},
      attributes: {exclude: ["updatedAt", "deletedAt"]} ,
      order: [["created_at", "DESC"]]
    })
  }

  async getDashboardStates(user_id: string){
    const [questions, answers, comments] = await Promise.all([
      db.Question.count({where: {user_id}}),
      db.Answer.count({where: {user_id}}),
      db.Comment.count({where: {user_id}}),
    ])

    return {
    totalQuestions: questions,
    totalAnswers: answers,
    totalComments: comments
  };
  }
}

export default new UserRepository();
