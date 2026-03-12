import { readdirSync } from "fs";
import { join, extname, basename } from "path";
import sequelize from "@/config/dbConfig"; // your Sequelize instance

const modelsDir = __dirname;
const db: Record<string, any> = {};

const modelFiles = readdirSync(modelsDir).filter((file) => {
  const ext = extname(file);
  const name = basename(file, ext);
  return (
    !["index.ts", "index.js"].includes(file) &&
    [".ts", ".js"].includes(ext) &&
    !name.startsWith(".")
  );
});

const models: any[] = [];

for (const file of modelFiles) {
  const modelPath = join(modelsDir, file);
  const modelModule = require(modelPath);

  const modelClass = modelModule.default || Object.values(modelModule)[0];

  if (typeof modelClass === "function") {
    models.push(modelClass);
    const modelName = modelClass.name;
    db[modelName] = modelClass;
    console.log(`✅ Loaded model: ${modelName}`);
  }
}

sequelize.addModels(models);

db.sequelize = sequelize;

export default db;
