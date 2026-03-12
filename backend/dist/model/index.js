"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.models = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const models = [];
exports.models = models;
const modelsDir = __dirname;
fs_1.default.readdirSync(modelsDir)
    .filter((file) => {
    return file.endsWith(".model.ts") || file.endsWith(".model.js");
})
    .forEach((file) => {
    const modelPath = path_1.default.join(modelsDir, file);
    const modelModule = require(modelPath);
    Object.keys(modelModule).forEach((exported) => {
        const model = modelModule[exported];
        models.push(model);
        console.log(`Loaded model: ${model.name}`);
    });
});
