import { Sequelize } from "sequelize-typescript";
import config from "@/config/config";

const dbConfig = config.development;

const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    dialect: dbConfig.dialect,
    logging: false,
    pool: {
      max: 20,
      idle: 10000,
      acquire: 30000,
    },
    models: [
      "User",
      "Answer",
      "Question",
      "Profile",
      "QuestionTag",
      "Role",
      "Tags",
      "Vote",
      "Comment",
    ],
  }
);
console.log(sequelize.models, "models");

sequelize
  .authenticate()
  .then(() => {
    console.log("Database connection has been established successfully.");
  })
  .catch((err: any) => {
    console.error("Unable to connect to the database:", err);
  });

export default sequelize;
