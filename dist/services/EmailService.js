"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailService = exports.EmailService = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const AppError_1 = require("../utils/AppError");
class EmailService {
    transporter;
    fromAddress;
    getTransporter() {
        if (this.transporter) {
            return this.transporter;
        }
        const host = process.env.MAIL_HOST;
        const user = process.env.MAIL_USER;
        const pass = process.env.MAIL_PASS;
        const port = process.env.MAIL_PORT ? Number(process.env.MAIL_PORT) : 587;
        if (!host || !user || !pass) {
            throw new AppError_1.AppError("Mail configuration is missing", 500, "MAIL_CONFIG_MISSING");
        }
        this.fromAddress = process.env.MAIL_FROM ?? user;
        this.transporter = nodemailer_1.default.createTransport({
            host,
            port,
            secure: port === 465,
            auth: { user, pass },
        });
        return this.transporter;
    }
    async sendMail({ to, subject, text }) {
        if (process.env.MAIL_LOG_ONLY === "true") {
            console.log("MAIL_LOG_ONLY enabled. Email suppressed.");
            console.log("To:", to);
            console.log("Subject:", subject);
            console.log("Text:", text);
            return;
        }
        const transporter = this.getTransporter();
        const from = this.fromAddress ?? process.env.MAIL_USER ?? "no-reply@example.com";
        try {
            await transporter.sendMail({ from, to, subject, text });
        }
        catch (error) {
            throw new AppError_1.AppError("Failed to send email", 500, "EMAIL_SEND_FAILED");
        }
    }
}
exports.EmailService = EmailService;
exports.emailService = new EmailService();
//# sourceMappingURL=EmailService.js.map