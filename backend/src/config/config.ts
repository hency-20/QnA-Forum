import "dotenv/config";
import { Dialect } from "sequelize";

const config = {
  development: {
    username: process.env.DB_USER!,
    password: process.env.DB_PASSWORD!,
    database: process.env.DB_NAME!,
    host: "127.0.0.1",
    dialect: "postgres" as Dialect,
  },
};

export default config;
module.exports = config;
