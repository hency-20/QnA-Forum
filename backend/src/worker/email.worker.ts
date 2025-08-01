import { Worker } from "bullmq";
import { redisConnection } from "@/jobs/redisConnection";
import { sendAnswerNotification } from "@/utils/mailer";

export const emailWorker = new Worker(
  "email-queue",
  async job => {
    const { to, questionTitle, answerContent, answeredBy } = job.data;
    await sendAnswerNotification({ to, questionTitle, answerContent, answeredBy });
     console.log("Email sent to", to);
  },
  { connection: redisConnection }
);
