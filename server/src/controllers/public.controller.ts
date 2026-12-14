import type { Request, Response } from 'express';
import type { RegisterRestaurantInput, VerifySignupOtpInput } from '@restaurant/shared';
import { SUBSCRIPTION_PLAN_CATALOG } from '@restaurant/shared';
import { signAccessToken } from '../utils/jwt.js';
import * as authService from '../services/auth.service.js';
import * as signupOtpService from '../services/signup-otp.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { setAuthCookies } from '../utils/cookies.js';

/**
 * Public sign-up, step 1: validate the details, confirm the email is unused
 * and send a 6-digit OTP. No account exists yet — registration details are
 * staged (password already hashed) until the code is confirmed.
 */
export const requestSignupOtp = asyncHandler(async (req: Request, res: Response) => {
  const body = req.validatedBody as RegisterRestaurantInput;
  const data = await signupOtpService.requestSignupOtp(body);
  res.status(202).json({
    success: true,
    data,
    message: `We sent a 6-digit code to ${data.email}. It expires in 5 minutes.`,
  });
});

/**
 * Public sign-up, step 2: confirm the OTP, then create the restaurant and its
 * owner and sign the new owner in — the same session bootstrap the previous
 * one-shot registration used.
 */
export const verifySignupOtp = asyncHandler(async (req: Request, res: Response) => {
  const body = req.validatedBody as VerifySignupOtpInput;
  const result = await signupOtpService.verifySignupOtp(body);

  const { sessionId, refreshToken } = await authService.startSession(
    result.user.id,
    req.ip,
    req.get('user-agent')?.slice(0, 256),
  );

  const accessToken = signAccessToken({
    userId: result.user.id,
    role: result.user.role,
    sessionId,
  });

  setAuthCookies(res, accessToken, refreshToken);

  res.status(201).json({
    success: true,
    data: result,
    message: 'Your restaurant workspace is ready.',
  });
});

/**
 * Public sign-up: request a fresh OTP for a pending registration (rate
 * limited, with a per-address cooldown).
 */
export const resendSignupOtp = asyncHandler(async (req: Request, res: Response) => {
  const body = req.validatedBody as { email: string };
  const data = await signupOtpService.resendSignupOtp(body.email);
  res.status(202).json({
    success: true,
    data,
    message: `We sent a new code to ${data.email}. It expires in 5 minutes.`,
  });
});

/**
 * The subscription tiers shown on the pricing page.
 */
export const listPlans = asyncHandler(async (_req: Request, res: Response) => {
  res.status(200).json({ success: true, data: { plans: SUBSCRIPTION_PLAN_CATALOG } });
});
