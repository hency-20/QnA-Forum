import { successResponse } from "@/utils/response";
import voteRepository from "./vote.repository";
import { VoteValues } from "./vote.type";

class VoteService {
  async createVote(data: VoteValues) {
    const existingVote = await voteRepository.findOne({
      where: {
        user_id: data.user_id,
        votable_id: data.votable_id,
        votable_type: data.votable_type,
      },
    });

    if (existingVote) {
      if (data.vote_type == existingVote?.vote_type) {
        await existingVote.destroy();
        return  { message: "Vote removed" };
      } else {
        await existingVote.update({ vote_type: data.vote_type });
        return { message: "Vote updated" }
      }
    }

    await voteRepository.create(data);
    return {message: "Vote Added"}
  }
}

export default new VoteService();
