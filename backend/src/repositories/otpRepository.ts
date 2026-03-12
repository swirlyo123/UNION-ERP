import { redis } from '../config/redis';
import { env } from '../config/env';

const OTP_KEY_PREFIX = 'otp:';

export const otpRepository = {
  async save(phone: string, otp: string): Promise<void> {
    const key = `${OTP_KEY_PREFIX}${phone}`;
    const ttlSeconds = env.OTP_EXPIRY_MINUTES * 60;
    await redis.set(key, otp, 'EX', ttlSeconds);
  },

  async get(phone: string): Promise<string | null> {
    const key = `${OTP_KEY_PREFIX}${phone}`;
    return redis.get(key);
  },

  async delete(phone: string): Promise<void> {
    const key = `${OTP_KEY_PREFIX}${phone}`;
    await redis.del(key);
  },
};
