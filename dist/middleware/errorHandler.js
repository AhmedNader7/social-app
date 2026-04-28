"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const AppError_1 = require("../utils/AppError");
const errorHandler = (err, _req, res, _next) => {
    if (err instanceof AppError_1.AppError) {
        const response = {
            status: "error",
            message: err.message,
        };
        if (err.code) {
            response.code = err.code;
        }
        return res.status(err.statusCode).json(response);
    }
    console.error(err);
    return res.status(500).json({
        status: "error",
        message: "Internal Server Error",
    });
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=errorHandler.js.map