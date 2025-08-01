import { Queue } from "bullmq";
import { redisConnection } from "./redisConnection";

export const emailQueue = new Queue("email-queue", {
  connection: redisConnection,
});
