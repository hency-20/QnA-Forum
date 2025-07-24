"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("module-alias/register");
const dotenv_1 = __importDefault(require("dotenv"));
const app_1 = __importDefault(require("./app"));
const dbConfig_1 = __importDefault(require("@/config/dbConfig"));
const logger_1 = require("@/utils/logger");
const cors_1 = __importDefault(require("cors"));
dotenv_1.default.config();
const PORT = process.env.PORT || 5000;
app_1.default.use((0, cors_1.default)({ origin: "http://localhost:5173", credentials: true }));
(() => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield dbConfig_1.default.sync();
        app_1.default.listen(PORT, () => {
            // logger.info(`server started at http://localhost:${PORT}`); 
        });
    }
    catch (err) {
        logger_1.logger.error(`Failed to start server", ${err}`);
    }
}))();
