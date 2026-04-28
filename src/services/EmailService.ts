import nodemailer, { type Transporter } from "nodemailer";
import { AppError } from "../utils/AppError";

type SendEmailInput = {
  to: string;
  subject: string;
  text: string;
};

export class EmailService {
  private transporter?: Transporter;
  private fromAddress?: string;

  private getTransporter(): Transporter {
    if (this.transporter) {
      return this.transporter;
    }

    const host = process.env.MAIL_HOST;
    const user = process.env.MAIL_USER;
    const pass = process.env.MAIL_PASS;
    const port = process.env.MAIL_PORT ? Number(process.env.MAIL_PORT) : 587;

    if (!host || !user || !pass) {
      throw new AppError(
        "Mail configuration is missing",
        500,
        "MAIL_CONFIG_MISSING",
      );
    }

    this.fromAddress = process.env.MAIL_FROM ?? user;
    this.transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    return this.transporter;
  }

  async sendMail({ to, subject, text }: SendEmailInput): Promise<void> {
    if (process.env.MAIL_LOG_ONLY === "true") {
      console.log("MAIL_LOG_ONLY enabled. Email suppressed.");
      console.log("To:", to);
      console.log("Subject:", subject);
      console.log("Text:", text);
      return;
    }

    const transporter = this.getTransporter();
    const from =
      this.fromAddress ?? process.env.MAIL_USER ?? "no-reply@example.com";

    try {
      await transporter.sendMail({ from, to, subject, text });
    } catch (error) {
      throw new AppError("Failed to send email", 500, "EMAIL_SEND_FAILED");
    }
  }
}

export const emailService = new EmailService();
