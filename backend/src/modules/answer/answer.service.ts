import answerRepository from "./answer.repository";
import { AddAnswer } from "./answer.type";

class AnswerService{

    async addAnswer(data: AddAnswer){
        const answer = await answerRepository.createAnswer( data.question_id,data.userId,data.content);
        return answer;
    }
}

export default new AnswerService();