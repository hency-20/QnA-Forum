import nodemailer from "nodemailer";
import ejs from "ejs";
import path from "path";

const transporter = nodemailer.createTransport({
  service: "gmail", 
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

export const sendAnswerNotification = async ({
  to,
  questionTitle,
  answerContent,
  answeredBy,
}: {
  to: string;
  questionTitle: string;
  answerContent: string;
  answeredBy: string;
}) => {
  const html = await ejs.renderFile(
    path.join(__dirname, "../views/emailMsg.ejs"),
    { questionTitle, answerContent, answeredBy }
  );

  await transporter.sendMail({
    to,
    from: process.env.MAIL_USER,
    subject: `New Answer on your Question: "${questionTitle}"`,
    html,
  });
};
