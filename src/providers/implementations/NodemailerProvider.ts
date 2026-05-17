import nodemailer, { type Transporter } from "nodemailer";
import { z } from "zod";
import { AppError } from "../../utils/AppError";
import type { IMailProvider, SendMailInput } from "../interfaces/IMailProvider";

const mailEnvSchema = z.object({
  MAIL_HOST: z.string().min(1),
  MAIL_USER: z.string().min(1),
  MAIL_PASS: z.string().min(1),
  MAIL_PORT: z.string().optional(),
  MAIL_FROM: z.string().optional(),
  MAIL_LOG_ONLY: z.string().optional(),
});

type MailEnv = z.infer<typeof mailEnvSchema>;

export class NodemailerProvider implements IMailProvider {
  private transporter?: Transporter;
  private fromAddress?: string;
  private readonly env: MailEnv;

  constructor() {
    this.env = this.getEnv();
  }

  async sendMail({ to, subject, text }: SendMailInput): Promise<void> {
    if (this.env.MAIL_LOG_ONLY === "true") {
      console.log("MAIL_LOG_ONLY enabled. Email suppressed.");
      console.log("To:", to);
      console.log("Subject:", subject);
      console.log("Text:", text);
      return;
    }

    const transporter = this.getTransporter();
    const from = this.fromAddress ?? this.env.MAIL_FROM ?? this.env.MAIL_USER;

    try {
      await transporter.sendMail({ from, to, subject, text });
    } catch (error) {
      throw new AppError("Failed to send email", 500, "EMAIL_SEND_FAILED");
    }
  }

  private getTransporter(): Transporter {
    if (this.transporter) {
      return this.transporter;
    }

    const port = this.env.MAIL_PORT ? Number(this.env.MAIL_PORT) : 587;
    this.fromAddress = this.env.MAIL_FROM ?? this.env.MAIL_USER;

    this.transporter = nodemailer.createTransport({
      host: this.env.MAIL_HOST,
      port,
      secure: port === 465,
      auth: { user: this.env.MAIL_USER, pass: this.env.MAIL_PASS },
    });

    return this.transporter;
  }

  private getEnv(): MailEnv {
    const parsed = mailEnvSchema.safeParse(process.env);
    if (!parsed.success) {
      throw new AppError(
        "Mail configuration is missing",
        500,
        "MAIL_CONFIG_MISSING",
      );
    }

    return parsed.data;
  }
}
