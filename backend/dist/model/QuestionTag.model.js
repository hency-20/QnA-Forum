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
exports.QuestionTag = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const Question_model_1 = require("./Question.model");
const Tags_model_1 = require("./Tags.model");
let QuestionTag = class QuestionTag extends sequelize_typescript_1.Model {
};
exports.QuestionTag = QuestionTag;
__decorate([
    sequelize_typescript_1.PrimaryKey,
    (0, sequelize_typescript_1.ForeignKey)(() => Question_model_1.Question),
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.UUID,
        allowNull: false,
    }),
    __metadata("design:type", String)
], QuestionTag.prototype, "question_id", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => Question_model_1.Question),
    __metadata("design:type", Question_model_1.Question)
], QuestionTag.prototype, "question", void 0);
__decorate([
    sequelize_typescript_1.PrimaryKey,
    (0, sequelize_typescript_1.ForeignKey)(() => Tags_model_1.Tag),
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.UUID,
        allowNull: false,
    }),
    __metadata("design:type", String)
], QuestionTag.prototype, "tag_id", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => Tags_model_1.Tag),
    __metadata("design:type", Tags_model_1.Tag)
], QuestionTag.prototype, "tag", void 0);
exports.QuestionTag = QuestionTag = __decorate([
    (0, sequelize_typescript_1.Table)({
        tableName: "question_tags",
        timestamps: true,
        paranoid: true,
        underscored: true,
    })
], QuestionTag);
