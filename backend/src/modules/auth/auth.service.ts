import { Login, User } from "@/modules/auth/auth.type";
import authRepository from "@/modules/auth/auth.repository";
import sequelize from "@/config/dbConfig";
import { comparePassword, generateToken, hashPassword } from "@/utils";
import { Role } from "@/model/Role.model";
import dotenv from "dotenv";
import { Profile } from "@/model/Profile.model";
dotenv.config();

class AuthService {
  async signup(data: User) {
    const transaction = await sequelize.transaction();
    try {
      const existingUser = await authRepository.findByEmail(data.email);
      if (existingUser) {
        throw new Error("Email already exists");
      }

      const userRole = await Role.findOne({ where: { name: "user" } });

      if (!userRole) {
        throw new Error("User role not found");
      }

      const hashedPass = await hashPassword(data.password);
      data.password = hashedPass;
      data.role_id = userRole.id;

      const user = await authRepository.create(data, { transaction });

      await sequelize.models.Profile.create(
        {
          user_id: user.id,
          img_url: process.env.DEFAULT_PROFILE_IMAGE,
        },
        {
          transaction,
        }
      );

      await transaction.commit();
      return user;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async login(data: Login) {
    const user = await authRepository.findByEmail(data.email, {
      include: [{ model: Role, attributes: ["name"] },{
        model: Profile, attributes: ["img_url"]
      }],
    });
  
    
    if (!user) {
      throw new Error("User not found");
    }

    const match = await comparePassword(data.password, user.password);
    if (!match) {
      throw new Error("Invalid credentials");
    }

    const token = await generateToken({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role.name,
    });
    return {
      name: user.name,
      id: user.id,
      email: user.email,
      role: user.role.name,
      img: user.profile.img_url,
      token: token,
    };
  }
}

export default new AuthService();
