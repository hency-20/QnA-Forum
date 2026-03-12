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
exports.Question = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const User_model_1 = require("./User.model");
const QuestionTag_model_1 = require("./QuestionTag.model");
const Tags_model_1 = require("./Tags.model");
const Comment_model_1 = require("./Comment.model");
const Vote_model_1 = require("./Vote.model");
let Question = class Question extends sequelize_typescript_1.Model {
};
exports.Question = Question;
__decorate([
    sequelize_typescript_1.PrimaryKey,
    (0, sequelize_typescript_1.Default)(sequelize_typescript_1.DataType.UUIDV4),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.UUID),
    __metadata("design:type", String)
], Question.prototype, "id", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => User_model_1.User),
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.UUID,
        allowNull: false
    }),
    __metadata("design:type", String)
], Question.prototype, "user_id", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.STRING,
        allowNull: false,
    }),
    __metadata("design:type", String)
], Question.prototype, "title", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.TEXT,
        allowNull: false,
    }),
    __metadata("design:type", String)
], Question.prototype, "description", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => User_model_1.User),
    __metadata("design:type", User_model_1.User)
], Question.prototype, "user", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsToMany)(() => Tags_model_1.Tag, () => QuestionTag_model_1.QuestionTag),
    __metadata("design:type", Array)
], Question.prototype, "tags", void 0);
__decorate([
    (0, sequelize_typescript_1.HasMany)(() => Comment_model_1.Comment, {
        foreignKey: "comment_id",
        scope: { comment_type: "question" },
        constraints: false
    }),
    __metadata("design:type", Array)
], Question.prototype, "comments", void 0);
__decorate([
    (0, sequelize_typescript_1.HasMany)(() => Vote_model_1.Vote, {
        foreignKey: "votable_id",
        scope: { votable_type: "question" },
        constraints: false
    }),
    __metadata("design:type", Array)
], Question.prototype, "votes", void 0);
exports.Question = Question = __decorate([
    (0, sequelize_typescript_1.Table)({
        tableName: "questions",
        timestamps: true,
        paranoid: true,
        underscored: true,
    })
], Question);
