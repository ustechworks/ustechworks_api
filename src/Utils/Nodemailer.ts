import { createTransport } from "nodemailer";

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SENDER } = process.env;
const mailTransporter = createTransport({
  host: SMTP_HOST,
  port: +(SMTP_PORT ?? 465),
  secure: true,
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  },
});

export default class NodeMailer {
  static async send(
    to: string,
    subject: string,
    body: string
  ): Promise<string> {
    try {
      const info = await mailTransporter.sendMail({
        from: SMTP_SENDER,
        to,
        subject,
        html: body,
      });

      return info.messageId;
    } catch (error: any) {
      error.level = "Critical";
      throw new Error(error.message);
    }
  }
}
