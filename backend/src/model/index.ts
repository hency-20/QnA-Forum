import fs from "fs";
import path from "path";

import { ModelCtor } from "sequelize-typescript";

const models: ModelCtor[] = [];

const modelsDir = __dirname;

fs.readdirSync(modelsDir)
  .filter((file) => {
    return file.endsWith(".model.ts") || file.endsWith(".model.js");
  })
  .forEach((file) => {
    const modelPath = path.join(modelsDir, file);
    const modelModule = require(modelPath);
   

    Object.keys(modelModule).forEach((exported) => {
       const model = modelModule[exported];
      models.push(model);
      console.log(`Loaded model: ${model.name}`);
    });
  });
 

export { models };
