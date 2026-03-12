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
const auth_repository_1 = __importDefault(require("./auth.repository"));
const dbConfig_1 = __importDefault(require("@/config/dbConfig"));
const utils_1 = require("@/utils");
const Role_model_1 = require("@/model/Role.model");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
class AuthService {
    signup(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const transaction = yield dbConfig_1.default.transaction();
            try {
                const existingUser = yield auth_repository_1.default.findByEmail(data.email);
                if (existingUser) {
                    throw new Error("Email already exists");
                }
                const userRole = yield Role_model_1.Role.findOne({ where: { name: "user" } });
                if (!userRole) {
                    throw new Error("User role not found");
                }
                const hashedPass = yield (0, utils_1.hashPassword)(data.password);
                data.password = hashedPass;
                data.role_id = userRole.id;
                const user = yield auth_repository_1.default.create(data, { transaction });
                yield dbConfig_1.default.models.Profile.create({
                    user_id: user.id,
                    img_url: process.env.DEFAULT_PROFILE_IMAGE,
                }, {
                    transaction,
                });
                yield transaction.commit();
                return user;
            }
            catch (error) {
                yield transaction.rollback();
                throw error;
            }
        });
    }
    login(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield auth_repository_1.default.findByEmail(data.email, {
                include: [{ model: Role_model_1.Role, attributes: ["name"] }],
            });
            if (!user) {
                throw new Error("User not found");
            }
            const match = (0, utils_1.comparePassword)(data.password, user.password);
            if (!match)
                throw new Error("Invalid credentials");
            const token = yield (0, utils_1.generateToken)({
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role.name,
            });
            return {
                id: user.id,
                email: user.email,
                role: user.role.name,
                token: token,
            };
        });
    }
}
exports.default = new AuthService();
