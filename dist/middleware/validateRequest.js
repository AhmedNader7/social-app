"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRequestQuery = exports.validateRequestParams = exports.validateRequestBody = void 0;
const zod_1 = require("zod");
const AppError_1 = require("../utils/AppError");
const validateRequestBody = (schema) => (req, _res, next) => {
    try {
        const parsed = schema.parse(req.body);
        req.body = parsed;
        next();
    }
    catch (error) {
        if (error instanceof zod_1.ZodError) {
            return next(new AppError_1.AppError("Invalid request body", 400, "VALIDATION_ERROR"));
        }
        return next(error);
    }
};
exports.validateRequestBody = validateRequestBody;
const validateRequestParams = (schema) => (req, _res, next) => {
    try {
        const parsed = schema.parse(req.params);
        req.params = parsed;
        next();
    }
    catch (error) {
        if (error instanceof zod_1.ZodError) {
            return next(new AppError_1.AppError("Invalid request parameters", 400, "VALIDATION_ERROR"));
        }
        return next(error);
    }
};
exports.validateRequestParams = validateRequestParams;
const validateRequestQuery = (schema) => (req, _res, next) => {
    try {
        const parsed = schema.parse(req.query);
        req.query = parsed;
        next();
    }
    catch (error) {
        if (error instanceof zod_1.ZodError) {
            return next(new AppError_1.AppError("Invalid request query", 400, "VALIDATION_ERROR"));
        }
        return next(error);
    }
};
exports.validateRequestQuery = validateRequestQuery;
//# sourceMappingURL=validateRequest.js.map