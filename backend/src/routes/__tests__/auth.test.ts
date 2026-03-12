import request from 'supertest';
import app from '../../app';
import { otpRepository } from '../../repositories/otpRepository';
import { userRepository } from '../../repositories/userRepository';
import { UserRole, LanguagePref } from '@erp/shared';

// Mock repositories to avoid real DB/Redis in unit tests
jest.mock('../../repositories/otpRepository');
jest.mock('../../repositories/userRepository');

const mockOtpRepo = otpRepository as jest.Mocked<typeof otpRepository>;
const mockUserRepo = userRepository as jest.Mocked<typeof userRepository>;

const mockUser = {
  id: '123e4567-e89b-12d3-a456-426614174000',
  name: 'Admin User',
  phone: '+97300000000',
  email: 'admin@aluminiumwood.bh',
  role: UserRole.Admin,
  language_pref: LanguagePref.En,
  is_active: true,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

describe('POST /api/auth/otp/send', () => {
  beforeEach(() => jest.clearAllMocks());

  it('returns 200 when phone is registered', async () => {
    mockUserRepo.findByPhone.mockResolvedValue(mockUser);
    mockOtpRepo.save.mockResolvedValue(undefined);

    const res = await request(app)
      .post('/api/auth/otp/send')
      .send({ phone: '+97300000000' });

    expect(res.status).toBe(200);
    expect(res.body.message).toBeDefined();
    expect(mockOtpRepo.save).toHaveBeenCalledWith('+97300000000', expect.stringMatching(/^\d{6}$/));
  });

  it('returns 200 even when phone is NOT registered (no enumeration)', async () => {
    mockUserRepo.findByPhone.mockResolvedValue(null);

    const res = await request(app)
      .post('/api/auth/otp/send')
      .send({ phone: '+97399999999' });

    expect(res.status).toBe(200);
    expect(mockOtpRepo.save).not.toHaveBeenCalled();
  });

  it('returns 422 for invalid phone format', async () => {
    const res = await request(app)
      .post('/api/auth/otp/send')
      .send({ phone: 'not-a-phone' });

    expect(res.status).toBe(422);
  });

  it('returns 422 when phone is missing', async () => {
    const res = await request(app)
      .post('/api/auth/otp/send')
      .send({});

    expect(res.status).toBe(422);
  });
});

describe('POST /api/auth/otp/verify', () => {
  beforeEach(() => jest.clearAllMocks());

  it('returns 200 with token when OTP is correct', async () => {
    mockOtpRepo.get.mockResolvedValue('123456');
    mockOtpRepo.delete.mockResolvedValue(undefined);
    mockUserRepo.findByPhone.mockResolvedValue(mockUser);

    const res = await request(app)
      .post('/api/auth/otp/verify')
      .send({ phone: '+97300000000', otp: '123456' });

    expect(res.status).toBe(200);
    expect(res.body.accessToken).toBeDefined();
    expect(res.body.user.role).toBe(UserRole.Admin);
    expect(mockOtpRepo.delete).toHaveBeenCalledWith('+97300000000');
  });

  it('returns 400 when OTP is wrong', async () => {
    mockOtpRepo.get.mockResolvedValue('999999');

    const res = await request(app)
      .post('/api/auth/otp/verify')
      .send({ phone: '+97300000000', otp: '123456' });

    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  it('returns 400 when OTP has expired (null from Redis)', async () => {
    mockOtpRepo.get.mockResolvedValue(null);

    const res = await request(app)
      .post('/api/auth/otp/verify')
      .send({ phone: '+97300000000', otp: '123456' });

    expect(res.status).toBe(400);
  });

  it('returns 422 when OTP is not 6 digits', async () => {
    const res = await request(app)
      .post('/api/auth/otp/verify')
      .send({ phone: '+97300000000', otp: '12' });

    expect(res.status).toBe(422);
  });
});
