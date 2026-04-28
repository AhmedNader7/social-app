import jwt from "jsonwebtoken";
import { type RegisterUserDTO } from "../dtos/auth/RegisterUserDTO";
import { type User } from "../models/User";
import { UserRepository } from "../repositories/UserRepository";
import { AppError } from "../utils/AppError";
import { hashService } from "../utils/hashService";
import { generateOtp } from "../utils/otp";
import { emailService } from "./EmailService";
import { redisService, type OtpPurpose } from "./RedisService";

const OTP_TTL_SECONDS = 300;

export class AuthService {
  private readonly repository: UserRepository;

  constructor(repository = new UserRepository()) {
    this.repository = repository;
  }

  async login(email: string, password: string): Promise<{ token: string }> {
    const user = await this.repository.findByEmailWithPassword(email);

    if (!user || !user.password) {
      throw new AppError("Invalid credentials", 401, "INVALID_CREDENTIALS");
    }

    const passwordMatches = await hashService.compare(password, user.password);

    if (!passwordMatches) {
      throw new AppError("Invalid credentials", 401, "INVALID_CREDENTIALS");
    }

    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      throw new AppError("JWT_SECRET is not set", 500, "MISSING_JWT_SECRET");
    }

    const token = jwt.sign(
      { sub: user.id, username: user.username, roles: user.roles },
      jwtSecret,
      { expiresIn: "1h" },
    );

    return { token };
  }

  async register(payload: RegisterUserDTO) {
    const normalizedEmail = this.normalizeEmail(payload.email);
    const username = payload.username.trim();

    const [emailExists, usernameExists] = await Promise.all([
      this.repository.findByEmail(normalizedEmail),
      this.repository.findByUsername(username),
    ]);

    if (emailExists || usernameExists) {
      throw new AppError("User already exists", 409, "USER_ALREADY_EXISTS");
    }

    const hashedPassword = await hashService.hash(payload.password);

    const userData: User = {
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

  private normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
  }

  private async sendOtp(email: string, purpose: OtpPurpose): Promise<void> {
    const otp = generateOtp();
    await redisService.setOtp(email, otp, purpose, OTP_TTL_SECONDS);

    const subject =
      purpose === "verify" ? "Verify your account" : "Reset your password";
    const text =
      purpose === "verify"
        ? `Your verification code is ${otp}. It expires in 5 minutes.`
        : `Your password reset code is ${otp}. It expires in 5 minutes.`;

    await emailService.sendMail({ to: email, subject, text });
  }

  async verifyAccount(email: string, otp: string): Promise<void> {
    const normalizedEmail = this.normalizeEmail(email);
    const user = await this.repository.findByEmail(normalizedEmail);

    if (!user) {
      throw new AppError("User not found", 404, "USER_NOT_FOUND");
    }

    const storedOtp = await redisService.getOtp(normalizedEmail, "verify");
    if (!storedOtp || storedOtp !== otp) {
      throw new AppError("Invalid or expired OTP", 400, "INVALID_OTP");
    }

    user.isVerified = true;
    await user.save();
    await redisService.deleteOtp(normalizedEmail, "verify");
  }

  async resendOtp(email: string): Promise<void> {
    const normalizedEmail = this.normalizeEmail(email);
    const user = await this.repository.findByEmail(normalizedEmail);

    if (!user) {
      throw new AppError("User not found", 404, "USER_NOT_FOUND");
    }

    await this.sendOtp(user.email, "verify");
  }

  async forgotPassword(email: string): Promise<void> {
    const normalizedEmail = this.normalizeEmail(email);
    const user = await this.repository.findByEmail(normalizedEmail);

    if (!user) {
      throw new AppError("User not found", 404, "USER_NOT_FOUND");
    }

    await this.sendOtp(user.email, "reset");
  }

  async resetPassword(
    email: string,
    otp: string,
    newPassword: string,
  ): Promise<void> {
    const normalizedEmail = this.normalizeEmail(email);
    const user = await this.repository.findByEmail(normalizedEmail);

    if (!user) {
      throw new AppError("User not found", 404, "USER_NOT_FOUND");
    }

    const storedOtp = await redisService.getOtp(normalizedEmail, "reset");
    if (!storedOtp || storedOtp !== otp) {
      throw new AppError("Invalid or expired OTP", 400, "INVALID_OTP");
    }

    user.password = newPassword;
    await user.save();
    await redisService.deleteOtp(normalizedEmail, "reset");
  }
}

export const authService = new AuthService();
