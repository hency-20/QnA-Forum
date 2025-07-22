"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorResponse = exports.successResponse = void 0;
const successResponse = (res, data, message = "Success", statusCode = 200) => {
    return res.status(statusCode).json({
        message,
        data,
    });
};
exports.successResponse = successResponse;
const errorResponse = (res, error, message = "Error", statusCode = 500) => {
    return res.status(statusCode).json({
        message,
        error: error instanceof Error ? error.message : error,
    });
};
exports.errorResponse = errorResponse;
