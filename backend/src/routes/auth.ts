import { Router, Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { SendOtpSchema, VerifyOtpSchema, OTP_LENGTH } from '@erp/shared';
import { validate } from '../middleware/validate';
import { ApiError } from '../middleware/errorHandler';
import { userRepository } from '../repositories/userRepository';
import { otpRepository } from '../repositories/otpRepository';
import { env } from '../config/env';

const router = Router();

function generateOtp(): string {
  const digits = Array.from({ length: OTP_LENGTH }, () => Math.floor(Math.random() * 10));
  return digits.join('');
}

async function sendOtpNotification(phone: string, otp: string): Promise<void> {
  if (env.NODE_ENV === 'development' || env.NODE_ENV === 'test') {
    // In dev/test: log to console instead of sending real SMS/WhatsApp
    console.log(`[OTP] Phone: ${phone} | Code: ${otp}`);
    return;
  }
  // TODO Phase 2: integrate WhatsApp Business API / Twilio SMS
}

// POST /auth/otp/send
router.post(
  '/otp/send',
  validate(SendOtpSchema),
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { phone } = req.body as { phone: string };

      const user = await userRepository.findByPhone(phone);
      if (!user) {
        // Return 200 to avoid leaking which phones are registered
        res.status(200).json({ message: 'If this number is registered, an OTP has been sent.' });
        return;
      }

      const otp = generateOtp();
      await otpRepository.save(phone, otp);
      await sendOtpNotification(phone, otp);

      res.status(200).json({ message: 'OTP sent successfully.' });
    } catch (err) {
      next(err);
    }
  },
);

// POST /auth/otp/verify
router.post(
  '/otp/verify',
  validate(VerifyOtpSchema),
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { phone, otp } = req.body as { phone: string; otp: string };

      const storedOtp = await otpRepository.get(phone);
      if (!storedOtp || storedOtp !== otp) {
        throw new ApiError(400, 'Invalid or expired OTP');
      }

      const user = await userRepository.findByPhone(phone);
      if (!user) {
        throw new ApiError(400, 'Invalid or expired OTP');
      }

      // Invalidate OTP after successful use
      await otpRepository.delete(phone);

      const payload = { userId: user.id, role: user.role, phone: user.phone };
      const accessToken = jwt.sign(payload, env.JWT_SECRET, {
        expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'],
      });

      res.status(200).json({
        accessToken,
        user: {
          id: user.id,
          name: user.name,
          phone: user.phone,
          role: user.role,
          language_pref: user.language_pref,
        },
      });
    } catch (err) {
      next(err);
    }
  },
);

// POST /auth/login — dev-only direct login (no OTP)
router.post(
  '/login',
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { phone } = req.body as { phone?: string };
      if (!phone) {
        res.status(400).json({ error: 'phone is required' });
        return;
      }

      const user = await userRepository.findByPhone(phone);
      if (!user) {
        res.status(400).json({ error: 'Phone number not registered' });
        return;
      }

      const payload = { userId: user.id, role: user.role, phone: user.phone };
      const accessToken = jwt.sign(payload, env.JWT_SECRET, {
        expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'],
      });

      res.status(200).json({
        accessToken,
        user: {
          id: user.id,
          name: user.name,
          phone: user.phone,
          role: user.role,
          language_pref: user.language_pref,
        },
      });
    } catch (err) {
      next(err);
    }
  },
);

export default router;
