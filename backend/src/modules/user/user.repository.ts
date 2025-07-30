import sequelize from "@/config/dbConfig";
import { User } from "@/model/User.model";
import { BaseRepository } from "@/repository/base.repository";
import { ModelStatic } from "sequelize";

const UserModel = sequelize.models.User as ModelStatic<User>;

class UserRepository extends BaseRepository<User>{
    constructor(){
        super(UserModel)
    }
}

export default new UserRepository();