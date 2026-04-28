"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPassword = exports.forgotPassword = exports.resendOtp = exports.verifyAccount = exports.register = exports.login = void 0;
const AuthService_1 = require("../services/AuthService");
const login = async (req, res, next) => {
    try {
        const payload = req.body;
        const { token } = await AuthService_1.authService.login(payload.email, payload.password);
        return res.status(200).json({ token });
    }
    catch (error) {
        return next(error);
    }
};
exports.login = login;
const register = async (req, res, next) => {
    try {
        const payload = req.body;
        const user = await AuthService_1.authService.register(payload);
        return res.status(201).json(user);
    }
    catch (error) {
        return next(error);
    }
};
exports.register = register;
const verifyAccount = async (req, res, next) => {
    try {
        const payload = req.body;
        await AuthService_1.authService.verifyAccount(payload.email, payload.otp);
        return res.status(200).json({ message: "Account verified" });
    }
    catch (error) {
        return next(error);
    }
};
exports.verifyAccount = verifyAccount;
const resendOtp = async (req, res, next) => {
    try {
        const payload = req.body;
        await AuthService_1.authService.resendOtp(payload.email);
        return res.status(200).json({ message: "OTP sent" });
    }
    catch (error) {
        return next(error);
    }
};
exports.resendOtp = resendOtp;
const forgotPassword = async (req, res, next) => {
    try {
        const payload = req.body;
        await AuthService_1.authService.forgotPassword(payload.email);
        return res.status(200).json({ message: "Password reset OTP sent" });
    }
    catch (error) {
        return next(error);
    }
};
exports.forgotPassword = forgotPassword;
const resetPassword = async (req, res, next) => {
    try {
        const payload = req.body;
        await AuthService_1.authService.resetPassword(payload.email, payload.otp, payload.password);
        return res.status(200).json({ message: "Password reset successful" });
    }
    catch (error) {
        return next(error);
    }
};
exports.resetPassword = resetPassword;
//# sourceMappingURL=AuthController.js.map