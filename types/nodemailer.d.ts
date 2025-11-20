declare module "nodemailer" {
  export interface TransportOptions {
    host: string;
    port: number;
    secure: boolean;
    auth: {
      user: string;
      pass: string;
    };
  }

  export interface MailOptions {
    from: string;
    to: string;
    subject: string;
    html?: string;
    text?: string;
  }

  export interface SentMessageInfo {
    messageId: string;
    [key: string]: any;
  }

  export interface Transporter {
    sendMail(
      mailOptions: MailOptions,
      callback?: (err: Error | null, info?: SentMessageInfo) => void
    ): Promise<SentMessageInfo>;
    verify(): Promise<boolean>;
  }

  export function createTransport(
    options: TransportOptions
  ): Transporter;

  export default {
    createTransport,
  };
}
