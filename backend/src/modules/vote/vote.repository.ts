import db from "@/model";
import { BaseRepository } from "@/repository/base.repository";

class VoteRepository extends BaseRepository<InstanceType<typeof db.User>> {
  constructor() {
    super(db.Vote);
  }
}

export default new VoteRepository();
