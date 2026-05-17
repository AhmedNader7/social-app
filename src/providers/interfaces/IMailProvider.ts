export type SendMailInput = {
  to: string;
  subject: string;
  text: string;
};

export interface IMailProvider {
  sendMail(input: SendMailInput): Promise<void>;
}
