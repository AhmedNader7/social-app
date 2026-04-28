import { type NextFunction, type Request, type Response } from "express";
import { type ForgotPasswordDTO } from "../dtos/auth/ForgotPasswordDTO";
import { type LoginDTO } from "../dtos/auth/LoginDTO";
import { type RegisterUserDTO } from "../dtos/auth/RegisterUserDTO";
import { type ResendOtpDTO } from "../dtos/auth/ResendOtpDTO";
import { type ResetPasswordDTO } from "../dtos/auth/ResetPasswordDTO";
import { type VerifyAccountDTO } from "../dtos/auth/VerifyAccountDTO";
import { authService } from "../services/AuthService";

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const payload = req.body as LoginDTO;
    const { token } = await authService.login(payload.email, payload.password);

    return res.status(200).json({ token });
  } catch (error) {
    return next(error);
  }
};

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const payload = req.body as RegisterUserDTO;
    const user = await authService.register(payload);

    return res.status(201).json(user);
  } catch (error) {
    return next(error);
  }
};

export const verifyAccount = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const payload = req.body as VerifyAccountDTO;
    await authService.verifyAccount(payload.email, payload.otp);

    return res.status(200).json({ message: "Account verified" });
  } catch (error) {
    return next(error);
  }
};

export const resendOtp = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const payload = req.body as ResendOtpDTO;
    await authService.resendOtp(payload.email);

    return res.status(200).json({ message: "OTP sent" });
  } catch (error) {
    return next(error);
  }
};

export const forgotPassword = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const payload = req.body as ForgotPasswordDTO;
    await authService.forgotPassword(payload.email);

    return res.status(200).json({ message: "Password reset OTP sent" });
  } catch (error) {
    return next(error);
  }
};

export const resetPassword = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const payload = req.body as ResetPasswordDTO;
    await authService.resetPassword(
      payload.email,
      payload.otp,
      payload.password,
    );

    return res.status(200).json({ message: "Password reset successful" });
  } catch (error) {
    return next(error);
  }
};
