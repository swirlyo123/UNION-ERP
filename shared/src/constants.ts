/** 1 BHD = 1000 fils. Always store currency as integer fils. */
export const BHD_FILS_MULTIPLIER = 1000;

/** Bahrain timezone — use for display formatting only. Store all dates as UTC. */
export const TIMEZONE = 'Asia/Bahrain';

/** VAT rate in Bahrain */
export const VAT_RATE = 0.1;

/** OTP length */
export const OTP_LENGTH = 6;

/** Supported locales */
export const LOCALES = ['en', 'ar'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';
