import "module-alias/register";
import dotenv from "dotenv";
import app from "./app";
import sequelize from "@/config/dbConfig";
import { logger } from "@/utils/logger";

dotenv.config();
const PORT = process.env.PORT || 5000;
  
(async () => {
  try {
    await sequelize.sync();
    app.listen(PORT, () => {
       //logger.info(`server started at http://localhost:${PORT}`);
    });
  } catch (err) {
    logger.error(`Failed to start server", ${err}`);
  }
})();
