import nodemailer from "nodemailer";
import ejs from "ejs";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const transpoter = nodemailer.createTransport({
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
    path.join(__dirname, "../views", "emailMsg.ejs"),
    { questionTitle, answerContent, answeredBy }
  );

  const mailData = {
    to,
    from: process.env.MAIL_USER,
    subject: `New Answer on your Question: "${questionTitle}"`,
    html,
  };

   await transpoter.sendMail(mailData, (error, info) => {
    if (error) {
      console.error("Error sending email:", error);
    } else {
      console.log(" Email sent:", info.response);
    }
  });

};
