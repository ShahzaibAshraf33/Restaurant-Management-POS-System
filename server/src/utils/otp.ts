import { createHmac, randomInt, timingSafeEqual } from 'node:crypto';
import { env } from '../config/env.js';

/**
 * Email OTP helpers for the public sign-up flow (module 3).
 *
 * Codes are short, so they are never stored verbatim: only an HMAC-SHA256
 * keyed with `JWT_SECRET` is persisted. A database leak alone does not allow
 * offline guessing over the 1e6 code space without the server secret.
 */

/** Length of the numeric code emailed to the owner. */
export const OTP_LENGTH = 6;

/** A code is valid for 5 minutes. */
export const OTP_TTL_MS = 5 * 60 * 1000;

/** Wrong guesses allowed per code before it is invalidated. */
export const OTP_MAX_ATTEMPTS = 5;

/** Minimum gap between two OTP emails for the same sign-up. */
export const OTP_RESEND_COOLDOWN_MS = 60 * 1000;

/**
 * Cryptographically secure, unbiased 6-digit code (`crypto.randomInt` uses
 * rejection sampling, so no modulo bias). Always zero-padded, e.g. `004172`.
 */
export function generateOtpCode(): string {
  return randomInt(0, 10 ** OTP_LENGTH).toString().padStart(OTP_LENGTH, '0');
}

/** Keyed hash of a code for one specific email — stored, never the code. */
export function hashOtpCode(email: string, code: string): string {
  return createHmac('sha256', env.JWT_SECRET).update(`${email}:${code}`).digest('hex');
}

/** Constant-time comparison of a submitted code against the stored hash. */
export function otpCodeMatches(email: string, code: string, storedHash: string): boolean {
  const actual = Buffer.from(hashOtpCode(email, code), 'hex');
  const expected = Buffer.from(storedHash, 'hex');
  if (actual.length === 0 || actual.length !== expected.length) {
    return false;
  }
  return timingSafeEqual(actual, expected);
}

/** A code stops working exactly at its expiry instant. */
export function isOtpExpired(expiresAt: Date, now: Date = new Date()): boolean {
  return expiresAt.getTime() <= now.getTime();
}
