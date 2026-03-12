import { BaseRepository } from "@/repository/base.repository";
import { CreateOptions } from "sequelize";
import  db  from "@/model";


class AuthRepository extends BaseRepository<InstanceType<typeof db.User>> {
  constructor() {
    super(db.User);
  }

  async findByEmail(email: string, options?: CreateOptions ) {
    return this.findOne({ where: { email } ,
    ...options});
  }
}

export default new AuthRepository();
