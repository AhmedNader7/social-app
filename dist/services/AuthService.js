"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = exports.AuthService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const UserRepository_1 = require("../repositories/UserRepository");
const AppError_1 = require("../utils/AppError");
const hashService_1 = require("../utils/hashService");
const otp_1 = require("../utils/otp");
const EmailService_1 = require("./EmailService");
const RedisService_1 = require("./RedisService");
const OTP_TTL_SECONDS = 300;
class AuthService {
    repository;
    constructor(repository = new UserRepository_1.UserRepository()) {
        this.repository = repository;
    }
    async login(email, password) {
        const user = await this.repository.findByEmailWithPassword(email);
        if (!user || !user.password) {
            throw new AppError_1.AppError("Invalid credentials", 401, "INVALID_CREDENTIALS");
        }
        const passwordMatches = await hashService_1.hashService.compare(password, user.password);
        if (!passwordMatches) {
            throw new AppError_1.AppError("Invalid credentials", 401, "INVALID_CREDENTIALS");
        }
        const jwtSecret = process.env.JWT_SECRET;
        if (!jwtSecret) {
            throw new AppError_1.AppError("JWT_SECRET is not set", 500, "MISSING_JWT_SECRET");
        }
        const token = jsonwebtoken_1.default.sign({ sub: user.id, username: user.username, roles: user.roles }, jwtSecret, { expiresIn: "1h" });
        return { token };
    }
    async register(payload) {
        const normalizedEmail = this.normalizeEmail(payload.email);
        const username = payload.username.trim();
        const [emailExists, usernameExists] = await Promise.all([
            this.repository.findByEmail(normalizedEmail),
            this.repository.findByUsername(username),
        ]);
        if (emailExists || usernameExists) {
            throw new AppError_1.AppError("User already exists", 409, "USER_ALREADY_EXISTS");
        }
        const hashedPassword = await hashService_1.hashService.hash(payload.password);
        const userData = {
            username,
            email: normalizedEmail,
            password: hashedPassword,
            roles: ["user"],
            isVerified: false,
            friends: [],
        };
        const user = await this.repository.create(userData);
        await this.sendOtp(normalizedEmail, "verify");
        return {
            id: user.id,
            username: user.username,
            email: user.email,
            isVerified: user.isVerified,
        };
    }
    normalizeEmail(email) {
        return email.trim().toLowerCase();
    }
    async sendOtp(email, purpose) {
        const otp = (0, otp_1.generateOtp)();
        await RedisService_1.redisService.setOtp(email, otp, purpose, OTP_TTL_SECONDS);
        const subject = purpose === "verify" ? "Verify your account" : "Reset your password";
        const text = purpose === "verify"
            ? `Your verification code is ${otp}. It expires in 5 minutes.`
            : `Your password reset code is ${otp}. It expires in 5 minutes.`;
        await EmailService_1.emailService.sendMail({ to: email, subject, text });
    }
    async verifyAccount(email, otp) {
        const normalizedEmail = this.normalizeEmail(email);
        const user = await this.repository.findByEmail(normalizedEmail);
        if (!user) {
            throw new AppError_1.AppError("User not found", 404, "USER_NOT_FOUND");
        }
        const storedOtp = await RedisService_1.redisService.getOtp(normalizedEmail, "verify");
        if (!storedOtp || storedOtp !== otp) {
            throw new AppError_1.AppError("Invalid or expired OTP", 400, "INVALID_OTP");
        }
        user.isVerified = true;
        await user.save();
        await RedisService_1.redisService.deleteOtp(normalizedEmail, "verify");
    }
    async resendOtp(email) {
        const normalizedEmail = this.normalizeEmail(email);
        const user = await this.repository.findByEmail(normalizedEmail);
        if (!user) {
            throw new AppError_1.AppError("User not found", 404, "USER_NOT_FOUND");
        }
        await this.sendOtp(user.email, "verify");
    }
    async forgotPassword(email) {
        const normalizedEmail = this.normalizeEmail(email);
        const user = await this.repository.findByEmail(normalizedEmail);
        if (!user) {
            throw new AppError_1.AppError("User not found", 404, "USER_NOT_FOUND");
        }
        await this.sendOtp(user.email, "reset");
    }
    async resetPassword(email, otp, newPassword) {
        const normalizedEmail = this.normalizeEmail(email);
        const user = await this.repository.findByEmail(normalizedEmail);
        if (!user) {
            throw new AppError_1.AppError("User not found", 404, "USER_NOT_FOUND");
        }
        const storedOtp = await RedisService_1.redisService.getOtp(normalizedEmail, "reset");
        if (!storedOtp || storedOtp !== otp) {
            throw new AppError_1.AppError("Invalid or expired OTP", 400, "INVALID_OTP");
        }
        user.password = newPassword;
        await user.save();
        await RedisService_1.redisService.deleteOtp(normalizedEmail, "reset");
    }
}
exports.AuthService = AuthService;
exports.authService = new AuthService();
//# sourceMappingURL=AuthService.js.map