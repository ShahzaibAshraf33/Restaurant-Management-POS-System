import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import type { RequestHandler } from 'express';
import { validate } from '../middleware/validate.js';
import * as publicController from '../controllers/public.controller.js';
import * as contactController from '../controllers/contact.controller.js';
import { registerRestaurantSchema, resendSignupOtpSchema, verifySignupOtpSchema } from '../validators/registration.schema.js';
import { submitContactMessageSchema } from '../validators/contact.schema.js';

const router = Router();

const rateLimitHandler: RequestHandler = (_req, res) => {
  res.status(429).json({
    success: false,
    message: 'Too many requests. Please try again later.',
  });
};

const registrationLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: rateLimitHandler,
});

// Resending costs a real email, so it gets a tighter window than the first
// request; the per-address cooldown is enforced on top of this.
const otpResendLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: rateLimitHandler,
});

// Verification attempts are bounded twice: this IP-level limit, plus the
// per-code attempt counter inside the service.
const otpVerifyLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 15,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: rateLimitHandler,
});

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: rateLimitHandler,
});

/**
 * Endpoints that are reachable without an account. Everything else in the API
 * requires an authenticated, tenant-scoped session.
 */
router.get('/plans', publicController.listPlans);

router.post(
  '/register/otp',
  registrationLimiter,
  validate({ body: registerRestaurantSchema }),
  publicController.requestSignupOtp,
);

router.post(
  '/register/verify',
  otpVerifyLimiter,
  validate({ body: verifySignupOtpSchema }),
  publicController.verifySignupOtp,
);

router.post(
  '/register/resend',
  otpResendLimiter,
  validate({ body: resendSignupOtpSchema }),
  publicController.resendSignupOtp,
);

router.post(
  '/contact',
  contactLimiter,
  validate({ body: submitContactMessageSchema }),
  contactController.submitMessage,
);

export default router;
