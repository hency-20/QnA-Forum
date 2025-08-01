import { emailQueue } from "@/jobs/email.queue";
import answerRepository from "./answer.repository";
import { AddAnswer } from "./answer.type";
import questionRepository from "../question/question.repository";

class AnswerService{

    async addAnswer(data: AddAnswer){
          const answer = await answerRepository.createAnswer(
      data.question_id,
      data.userId,
      data.content
    );


    const question = await questionRepository.findByPk(data.question_id, {
      include: ["user"],
    });

    const owner = question?.user;

    

    if (owner && owner.id !== data.userId) {
  
      await emailQueue.add("email-queue", {
        to: owner.email,
        username: owner.name,
        questionTitle: question.title,
        answerContent: data.content,
      });
      console.log("mail send");
      
    }
    return answer;
    }


}

export default new AnswerService();