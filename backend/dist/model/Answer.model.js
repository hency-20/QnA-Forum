"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Answer = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const User_model_1 = require("./User.model");
const Question_model_1 = require("./Question.model");
const Comment_model_1 = require("./Comment.model");
const Vote_model_1 = require("./Vote.model");
let Answer = class Answer extends sequelize_typescript_1.Model {
};
exports.Answer = Answer;
__decorate([
    sequelize_typescript_1.PrimaryKey,
    (0, sequelize_typescript_1.Default)(sequelize_typescript_1.DataType.UUIDV4),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.UUID),
    __metadata("design:type", String)
], Answer.prototype, "id", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => User_model_1.User),
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.UUID,
        allowNull: false,
    }),
    __metadata("design:type", String)
], Answer.prototype, "user_id", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => Question_model_1.Question),
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.UUID,
        allowNull: false,
    }),
    __metadata("design:type", String)
], Answer.prototype, "question_id", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.TEXT,
        allowNull: false,
    }),
    __metadata("design:type", String)
], Answer.prototype, "content", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => User_model_1.User),
    __metadata("design:type", User_model_1.User)
], Answer.prototype, "user", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => Question_model_1.Question),
    __metadata("design:type", Question_model_1.Question)
], Answer.prototype, "question", void 0);
__decorate([
    (0, sequelize_typescript_1.HasMany)(() => Comment_model_1.Comment, {
        foreignKey: "comment_id",
        scope: { comment_type: "answer" },
        constraints: false,
    }),
    __metadata("design:type", Array)
], Answer.prototype, "comments", void 0);
__decorate([
    (0, sequelize_typescript_1.HasMany)(() => Vote_model_1.Vote, {
        foreignKey: "votable_id",
        scope: { votable_type: "answer" },
        constraints: false
    }),
    __metadata("design:type", Array)
], Answer.prototype, "votes", void 0);
exports.Answer = Answer = __decorate([
    (0, sequelize_typescript_1.Table)({
        tableName: "answers",
        timestamps: true,
        paranoid: true,
        underscored: true,
    })
], Answer);
