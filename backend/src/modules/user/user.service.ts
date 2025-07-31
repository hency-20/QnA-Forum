import sequelize from "@/config/dbConfig";
import userRepository from "./user.repository";
import { Profile } from "./user.type";
import { errorResponse } from "@/utils/response";
import { Question } from "@/model/Question.model";

class UserRepository {
  async getProfile(userId: string) {
    const user = await userRepository.findByPk(userId, {
      include: [
        
        { model: sequelize.models.Profile, attributes: ["bio", "img_url"] },
      ],
       attributes: { exclude: ["updatedAt", "deletedAt"] }
    });

    return user;
  }

  async updateProfile(data: Profile) {
    const user = await userRepository.findByPk(data.user_id);
    if (!user) {
      return { msg: "User not found" };
    }

    user.name = data.name;
    await user.save();

    let profile = await sequelize.models.Profile.findOne({
      where: { user_id: user.id },
    });
    if (!profile) {
      profile = await sequelize.models.Profile.create({
        user_id: user.id,
        bio: data.bio,
        img_url: data.img_url,
      });
    } else {
      await profile.update({ bio: data.bio, img_url: data.img_url });
    }
  }

  async closeQuestion(userId: string, question_id: string){
    const question = await Question.findByPk(question_id);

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
    return await Question.findAll({
      where: {user_id},
      attributes: {exclude: ["updatedAt", "deletedAt"]} ,
      order: [["created_at", "DESC"]]
    })
  }
}

export default new UserRepository();
