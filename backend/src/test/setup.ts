// Set test environment variables before any module loads
process.env.DATABASE_URL = 'postgresql://erp_user:erp_password@localhost:5432/aluminium_wood_erp_test';
process.env.JWT_SECRET = 'test-secret-key-at-least-32-characters-long';
process.env.JWT_EXPIRES_IN = '1h';
process.env.OTP_EXPIRY_MINUTES = '5';
process.env.PORT = '4001';
process.env.NODE_ENV = 'test';
process.env.ALLOWED_ORIGINS = 'http://localhost:3000';
process.env.REDIS_URL = 'redis://localhost:6379';
