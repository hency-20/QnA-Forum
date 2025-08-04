import { BaseRepository } from "@/repository/base.repository";
import db from "@/model";

class AdminRepository extends BaseRepository<InstanceType<typeof db.User>> {
  constructor() {
    super(db.User);
  }
}

export default new AdminRepository();
