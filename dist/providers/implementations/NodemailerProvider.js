"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NodemailerProvider = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const zod_1 = require("zod");
const AppError_1 = require("../../utils/AppError");
const mailEnvSchema = zod_1.z.object({
    MAIL_HOST: zod_1.z.string().min(1),
    MAIL_USER: zod_1.z.string().min(1),
    MAIL_PASS: zod_1.z.string().min(1),
    MAIL_PORT: zod_1.z.string().optional(),
    MAIL_FROM: zod_1.z.string().optional(),
    MAIL_LOG_ONLY: zod_1.z.string().optional(),
});
class NodemailerProvider {
    transporter;
    fromAddress;
    env;
    constructor() {
        this.env = this.getEnv();
    }
    async sendMail({ to, subject, text }) {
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
        }
        catch (error) {
            throw new AppError_1.AppError("Failed to send email", 500, "EMAIL_SEND_FAILED");
        }
    }
    getTransporter() {
        if (this.transporter) {
            return this.transporter;
        }
        const port = this.env.MAIL_PORT ? Number(this.env.MAIL_PORT) : 587;
        this.fromAddress = this.env.MAIL_FROM ?? this.env.MAIL_USER;
        this.transporter = nodemailer_1.default.createTransport({
            host: this.env.MAIL_HOST,
            port,
            secure: port === 465,
            auth: { user: this.env.MAIL_USER, pass: this.env.MAIL_PASS },
        });
        return this.transporter;
    }
    getEnv() {
        const parsed = mailEnvSchema.safeParse(process.env);
        if (!parsed.success) {
            throw new AppError_1.AppError("Mail configuration is missing", 500, "MAIL_CONFIG_MISSING");
        }
        return parsed.data;
    }
}
exports.NodemailerProvider = NodemailerProvider;
//# sourceMappingURL=NodemailerProvider.js.map