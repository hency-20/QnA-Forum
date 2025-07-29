import sequelize from "@/config/dbConfig";
import { Vote } from "@/model/Vote.model";
import { BaseRepository } from "@/repository/base.repository";
import { ModelStatic } from "sequelize";

const VoteModel = sequelize.models.Vote as ModelStatic<Vote>;
class VoteRepository extends BaseRepository<Vote>{
  constructor() {
    super(VoteModel);
  }
}

export default new VoteRepository();