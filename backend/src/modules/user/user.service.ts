import sequelize from "@/config/dbConfig";
import userRepository from "./user.repository";
import { Profile } from "./user.type";
import { errorResponse } from "@/utils/response";

class UserRepository {
  async getProfile(userId: string) {
    const user = await userRepository.findByPk(userId, {
      include: [
        { model: sequelize.models.Profile, attributes: ["bio", "img_url"] },
      ],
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
}

export default new UserRepository();
