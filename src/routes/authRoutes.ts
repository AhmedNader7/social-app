import { Router } from "express";
import {
  forgotPassword,
  login,
  register,
  resendOtp,
  resetPassword,
  verifyAccount,
} from "../controllers/AuthController";
import { forgotPasswordSchema } from "../dtos/auth/ForgotPasswordDTO";
import { loginSchema } from "../dtos/auth/LoginDTO";
import { registerUserSchema } from "../dtos/auth/RegisterUserDTO";
import { resendOtpSchema } from "../dtos/auth/ResendOtpDTO";
import { resetPasswordSchema } from "../dtos/auth/ResetPasswordDTO";
import { verifyAccountSchema } from "../dtos/auth/VerifyAccountDTO";
import { validateRequestBody } from "../middleware/validateRequest";

const router = Router();

router.post("/login", validateRequestBody(loginSchema), login);
router.post("/register", validateRequestBody(registerUserSchema), register);
router.post("/verify", validateRequestBody(verifyAccountSchema), verifyAccount);
router.post("/resend-otp", validateRequestBody(resendOtpSchema), resendOtp);
router.post(
  "/forgot-password",
  validateRequestBody(forgotPasswordSchema),
  forgotPassword,
);
router.post(
  "/reset-password",
  validateRequestBody(resetPasswordSchema),
  resetPassword,
);

export { router as authRouter };
