import { BaseRepository } from "@/repository/base.repository";
import sequelize from "@/config/dbConfig";
import { User } from "@/model/User.model";
import { CreateOptions, ModelStatic } from "sequelize";

const UserModel = sequelize.models.User as ModelStatic<User>;
class AuthRepository extends BaseRepository<User> {
  constructor() {
    super(UserModel);
  }

  async findByEmail(email: string, options?: CreateOptions ) {
    return this.findOne({ where: { email } ,
    ...options});
  }
}

export default new AuthRepository();
