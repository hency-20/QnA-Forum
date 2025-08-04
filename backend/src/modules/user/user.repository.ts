import db from "@/model";
import { BaseRepository } from "@/repository/base.repository";

class UserRepository extends BaseRepository<InstanceType<typeof db.User>> {
  constructor() {
    super(db.User);
  }
}

export default new UserRepository();
