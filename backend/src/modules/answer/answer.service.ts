import { emailQueue } from "@/jobs/email.queue";
import answerRepository from "./answer.repository";
import { AddAnswer } from "./answer.type";
import questionRepository from "../question/question.repository";
import userRepository from "../user/user.repository";

class AnswerService {
  async addAnswer(data: AddAnswer) {
    const answer = await answerRepository.createAnswer(
      data.question_id,
      data.userId,
      data.content
    );

    const question = await questionRepository.findByPk(data.question_id, {
      include: ["user"],
    });
    const answeredByUser = await userRepository.findByPk(data.userId);
    const owner = question?.user;

    if (owner && owner.id !== data.userId) {
      await emailQueue.add("email-queue", {
        to: owner.email,
        questionTitle: question.title,
        answerContent: data.content,
        answeredBy: answeredByUser?.name,
      });
    }
    return answer;
  }
}

export default new AnswerService();
