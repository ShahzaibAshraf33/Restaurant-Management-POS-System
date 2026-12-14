import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { RegisterRestaurantInput } from '@restaurant/shared';
import { prisma } from '../../src/config/prisma.js';
import { OTP_MAX_ATTEMPTS, OTP_RESEND_COOLDOWN_MS } from '../../src/utils/otp.js';
import {
  requestSignupOtp,
  resendSignupOtp,
  verifySignupOtp,
} from '../../src/services/signup-otp.service.js';
import { registerRestaurant } from '../../src/services/registration.service.js';
import { createTenant } from '../helpers/factories.js';

interface CapturedEmail {
  to: string;
  subject: string;
  text: string;
  html: string;
}

/**
 * The mailer is replaced so tests can read the code that would have been
 * delivered, and so no test ever depends on (or hits) a real SMTP server.
 */
const sentEmails = vi.hoisted(() => [] as CapturedEmail[]);

vi.mock('../../src/utils/mailer.js', () => ({
  isEmailConfigured: () => true,
  sendEmail: vi.fn(async (params: CapturedEmail) => {
    sentEmails.push(params);
  }),
}));

const EMAIL = 'olive@otp.test';

function input(overrides: Partial<RegisterRestaurantInput> = {}): RegisterRestaurantInput {
  return {
    restaurantName: 'Otp Bistro',
    ownerName: 'Olive Owner',
    email: EMAIL,
    password: 'Owner@12345',
    confirmPassword: 'Owner@12345',
    ...overrides,
  };
}

/** Extracts the 6-digit code from the most recent email sent to an address. */
function lastCodeFor(email: string): string {
  const mail = [...sentEmails].reverse().find((message) => message.to === email);
  if (!mail) throw new Error(`No OTP email captured for ${email}`);
  const match = mail.text.match(/\b(\d{6})\b/);
  if (!match) throw new Error('No 6-digit code found in the OTP email body');
  return match[1];
}

/** Pretend the per-address cooldown has passed. */
async function ageLastSentBy(extraMs: number): Promise<void> {
  await prisma.signupVerification.update({
    where: { email: EMAIL },
    data: { lastSentAt: new Date(Date.now() - OTP_RESEND_COOLDOWN_MS - extraMs) },
  });
}

describe('signup email OTP', () => {
  beforeEach(() => {
    sentEmails.length = 0;
  });

  it('stages the signup without creating an account, then creates it on the correct code', async () => {
    const dispatch = await requestSignupOtp(input());
    expect(dispatch).toEqual({
      email: EMAIL,
      expiresInSeconds: 300,
      resendAfterSeconds: 60,
    });

    // Step 1 must not create anything: no owner, no venue.
    expect(await prisma.user.findUnique({ where: { email: EMAIL } })).toBeNull();
    expect(await prisma.restaurant.findFirst({ where: { email: EMAIL } })).toBeNull();

    const code = lastCodeFor(EMAIL);
    const staged = await prisma.signupVerification.findUnique({ where: { email: EMAIL } });
    expect(staged).not.toBeNull();
    // Only hashes are stored: keyed HMAC for the code, bcrypt for the password.
    expect(staged!.codeHash).toMatch(/^[0-9a-f]{64}$/);
    expect(staged!.codeHash).not.toContain(code);
    expect(staged!.passwordHash.startsWith('$2')).toBe(true);
    expect(staged!.passwordHash).not.toContain('Owner@12345');

    const result = await verifySignupOtp({ email: EMAIL, code });
    expect(result.user.email).toBe(EMAIL);
    expect(result.user.role).toBe('ADMIN');
    expect(result.restaurant.name).toBe('Otp Bistro');

    expect(await prisma.user.findUnique({ where: { email: EMAIL } })).not.toBeNull();
    expect(await prisma.restaurant.findFirst({ where: { email: EMAIL } })).not.toBeNull();

    // The code is single-use: it cannot be replayed after success.
    const consumed = await prisma.signupVerification.findUnique({ where: { email: EMAIL } });
    expect(consumed!.consumedAt).not.toBeNull();
    await expect(verifySignupOtp({ email: EMAIL, code })).rejects.toMatchObject({
      statusCode: 400,
    });
  });

  it('rejects a wrong code and locks the code after too many attempts', async () => {
    await requestSignupOtp(input());
    const realCode = lastCodeFor(EMAIL);
    const wrongCode = realCode === '111111' ? '222222' : '111111';

    for (let attempt = 1; attempt <= OTP_MAX_ATTEMPTS; attempt += 1) {
      await expect(verifySignupOtp({ email: EMAIL, code: wrongCode })).rejects.toMatchObject({
        statusCode: 400,
      });
    }

    // Even the correct code is refused once the attempt budget is spent.
    await expect(verifySignupOtp({ email: EMAIL, code: realCode })).rejects.toMatchObject({
      statusCode: 400,
    });
    expect(await prisma.user.findUnique({ where: { email: EMAIL } })).toBeNull();
  });

  it('rejects an expired code', async () => {
    await requestSignupOtp(input());
    const code = lastCodeFor(EMAIL);

    await prisma.signupVerification.update({
      where: { email: EMAIL },
      data: { expiresAt: new Date(Date.now() - 1000) },
    });

    await expect(verifySignupOtp({ email: EMAIL, code })).rejects.toMatchObject({
      statusCode: 400,
      message: expect.stringContaining('expired'),
    });
    expect(await prisma.user.findUnique({ where: { email: EMAIL } })).toBeNull();
  });

  it('enforces the resend cooldown and only the newest code works', async () => {
    await requestSignupOtp(input());
    const firstCode = lastCodeFor(EMAIL);

    // Too soon: the cooldown rejects the resend.
    await expect(resendSignupOtp(EMAIL)).rejects.toMatchObject({ statusCode: 429 });

    // After the cooldown a fresh code is issued and the old one is dead.
    await ageLastSentBy(1000);
    const dispatch = await resendSignupOtp(EMAIL);
    expect(dispatch.email).toBe(EMAIL);

    const secondCode = lastCodeFor(EMAIL);
    await expect(verifySignupOtp({ email: EMAIL, code: firstCode })).rejects.toMatchObject({
      statusCode: 400,
    });

    const result = await verifySignupOtp({ email: EMAIL, code: secondCode });
    expect(result.user.email).toBe(EMAIL);
  });

  it('refuses to send a code for an email that already has an account', async () => {
    await createTenant({ ownerEmail: 'taken@otp.test' });

    await expect(requestSignupOtp(input({ email: 'taken@otp.test' }))).rejects.toMatchObject({
      statusCode: 409,
    });
    expect(sentEmails).toHaveLength(0);
    expect(
      await prisma.signupVerification.findUnique({ where: { email: 'taken@otp.test' } }),
    ).toBeNull();
  });

  it('never creates a second account if the email is taken between request and verify', async () => {
    await requestSignupOtp(input({ email: 'race@otp.test' }));
    const code = lastCodeFor('race@otp.test');

    // Someone else claims the address while the code is still open.
    await registerRestaurant({
      restaurantName: 'Rival Venue',
      ownerName: 'Rival Owner',
      email: 'race@otp.test',
      password: 'Owner@12345',
      confirmPassword: 'Owner@12345',
    });

    await expect(verifySignupOtp({ email: 'race@otp.test', code })).rejects.toMatchObject({
      statusCode: 409,
    });
    expect(await prisma.user.count({ where: { email: 'race@otp.test' } })).toBe(1);
  });

  it('surfaces email delivery failures and leaves nothing staged behind', async () => {
    const { sendEmail } = await import('../../src/utils/mailer.js');
    vi.mocked(sendEmail).mockRejectedValueOnce(new Error('smtp unavailable'));

    await expect(
      requestSignupOtp(input({ email: 'fail@otp.test' })),
    ).rejects.toMatchObject({ statusCode: 502 });

    expect(
      await prisma.signupVerification.findUnique({ where: { email: 'fail@otp.test' } }),
    ).toBeNull();
    expect(await prisma.user.findUnique({ where: { email: 'fail@otp.test' } })).toBeNull();

    // The user can retry immediately — a failed send must not lock them out.
    const dispatch = await requestSignupOtp(input({ email: 'fail@otp.test' }));
    expect(dispatch.email).toBe('fail@otp.test');
    expect(await lastCodeFor('fail@otp.test')).toHaveLength(6);
  });

  it('creates at most one account when the same code is verified concurrently', async () => {
    await requestSignupOtp(input({ email: 'concurrent@otp.test' }));
    const code = lastCodeFor('concurrent@otp.test');

    const outcomes = await Promise.allSettled([
      verifySignupOtp({ email: 'concurrent@otp.test', code }),
      verifySignupOtp({ email: 'concurrent@otp.test', code }),
    ]);

    expect(outcomes.filter((outcome) => outcome.status === 'fulfilled')).toHaveLength(1);
    expect(await prisma.user.count({ where: { email: 'concurrent@otp.test' } })).toBe(1);
    expect(await prisma.restaurant.count({ where: { email: 'concurrent@otp.test' } })).toBe(1);
  });

  it('keeps a single staged signup when two requests race', async () => {
    await Promise.all([requestSignupOtp(input()), requestSignupOtp(input())]);

    expect(await prisma.signupVerification.count({ where: { email: EMAIL } })).toBe(1);
    // Still nothing created before verification.
    expect(await prisma.user.findUnique({ where: { email: EMAIL } })).toBeNull();
  });
});
