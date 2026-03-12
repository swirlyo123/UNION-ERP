import { z } from 'zod';

export const SendOtpSchema = z.object({
  phone: z
    .string()
    .min(8, 'Phone number too short')
    .max(20, 'Phone number too long')
    .regex(/^\+?[0-9]{8,20}$/, 'Invalid phone number format'),
});

export const VerifyOtpSchema = z.object({
  phone: z
    .string()
    .min(8)
    .max(20)
    .regex(/^\+?[0-9]{8,20}$/, 'Invalid phone number format'),
  otp: z
    .string()
    .length(6, 'OTP must be 6 digits')
    .regex(/^[0-9]{6}$/, 'OTP must be numeric'),
});

export type SendOtpInput = z.infer<typeof SendOtpSchema>;
export type VerifyOtpInput = z.infer<typeof VerifyOtpSchema>;
