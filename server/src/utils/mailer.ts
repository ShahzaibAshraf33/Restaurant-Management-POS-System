import nodemailer, { type Transporter } from 'nodemailer';
import { env } from '../config/env.js';
import { logger } from './logger.js';

/**
 * Mailer used for password-reset and sign-up OTP emails (module 3).
 *
 * Credentials always come from the environment, never hardcoded, in one of
 * two shapes:
 *
 *  - `SMTP_*` for any provider, or
 *  - `GMAIL_USER` + `GMAIL_APP_PASSWORD` as a Gmail SMTP fallback
 *    (`smtp.gmail.com:587`), used when `SMTP_HOST` is not set.
 *
 * With neither configured, development logs the message to the server console
 * instead of sending it, which keeps flows fully testable without an SMTP
 * server. Production refuses instead of pretending the email went out.
 */

const GMAIL_HOST = 'smtp.gmail.com';
const DEFAULT_MAIL_FROM = 'no-reply@restaurant.local';

let transporter: Transporter | null = null;

/** True when real delivery is possible (any provider configured). */
export function isEmailConfigured(): boolean {
  return Boolean(env.SMTP_HOST || env.GMAIL_USER);
}

function getTransporter(): Transporter | null {
  if (transporter) {
    return transporter;
  }
  const port = env.SMTP_PORT ?? 587;
  const secure = port === 465;

  // Options are built inline so `createTransport` resolves its SMTP overload
  // directly (the `nodemailer/lib/smtp-transport` type subpath is not
  // resolvable under `moduleResolution: NodeNext`).
  if (env.SMTP_HOST) {
    transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port,
      secure,
      auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
    });
    return transporter;
  }
  if (env.GMAIL_USER) {
    transporter = nodemailer.createTransport({
      host: GMAIL_HOST,
      port,
      secure,
      auth: { user: env.GMAIL_USER, pass: env.GMAIL_APP_PASSWORD },
    });
    return transporter;
  }
  return null;
}

/**
 * Explicit `MAIL_FROM` wins; otherwise send as the authenticated account,
 * which is what providers such as Gmail require to avoid being rewritten or
 * marked as spam.
 */
function getFromAddress(): string {
  if (env.MAIL_FROM && env.MAIL_FROM !== DEFAULT_MAIL_FROM) {
    return env.MAIL_FROM;
  }
  return env.SMTP_USER ?? env.GMAIL_USER ?? DEFAULT_MAIL_FROM;
}

export interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
  text: string;
}

export async function sendEmail(params: SendEmailParams): Promise<void> {
  const active = getTransporter();
  if (!active) {
    if (env.NODE_ENV === 'production') {
      // Silently dropping the message would strand password resets and OTP
      // sign-ups; failing loudly surfaces the misconfiguration instead.
      throw new Error('Email transport is not configured');
    }
    logger.info(`[mailer:dev] Email to ${params.to}: ${params.subject}`);
    logger.info(`[mailer:dev] ${params.text}`);
    return;
  }
  await active.sendMail({
    from: getFromAddress(),
    to: params.to,
    subject: params.subject,
    html: params.html,
    text: params.text,
  });
}
