/// <reference types="@testing-library/jest-dom" />
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// Mock next-intl
jest.mock('next-intl', () => ({
  useTranslations: () => (key: string, params?: Record<string, string>) => {
    const map: Record<string, string> = {
      title: 'AluminiumWood ERP',
      subtitle: 'Sign in to your account',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+973 XXXX XXXX',
      sendOtp: 'Send OTP',
      otpLabel: 'One-Time Password',
      otpPlaceholder: 'Enter 6-digit code',
      verifyOtp: 'Verify & Sign In',
      backToPhone: '← Change number',
      otpSent: `OTP sent to ${params?.phone ?? ''}`,
      invalidOtp: 'Invalid or expired OTP. Please try again.',
      error: 'Something went wrong.',
    };
    return map[key] ?? key;
  },
  useLocale: () => 'en',
}));

// Mock next/navigation
const mockPush = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush }),
}));

// Mock useAuth hook
const mockSendOtp = jest.fn();
const mockVerifyOtp = jest.fn();
jest.mock('@/hooks/useAuth', () => ({
  useAuth: () => ({ sendOtp: mockSendOtp, verifyOtp: mockVerifyOtp, loading: false }),
}));

import LoginPage from '@/app/[locale]/(auth)/login/page';

describe('LoginPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders phone step by default', () => {
    render(<LoginPage />);
    expect(screen.getByText('AluminiumWood ERP')).toBeInTheDocument();
    expect(screen.getByLabelText('Phone Number')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send OTP' })).toBeInTheDocument();
  });

  it('advances to OTP step on successful send', async () => {
    mockSendOtp.mockResolvedValue({ success: true });
    render(<LoginPage />);

    await userEvent.type(screen.getByLabelText('Phone Number'), '+97300000000');
    fireEvent.submit(screen.getByRole('button', { name: 'Send OTP' }).closest('form')!);

    await waitFor(() => {
      expect(screen.getByLabelText('One-Time Password')).toBeInTheDocument();
    });
  });

  it('shows error when OTP send fails', async () => {
    mockSendOtp.mockResolvedValue({ success: false, error: 'Network error' });
    render(<LoginPage />);

    await userEvent.type(screen.getByLabelText('Phone Number'), '+97300000000');
    fireEvent.submit(screen.getByRole('button', { name: 'Send OTP' }).closest('form')!);

    await waitFor(() => {
      expect(screen.getByText('Network error')).toBeInTheDocument();
    });
  });

  it('redirects to dashboard on successful OTP verify', async () => {
    mockSendOtp.mockResolvedValue({ success: true });
    mockVerifyOtp.mockResolvedValue({ success: true, user: { name: 'Admin' } });
    render(<LoginPage />);

    // Step 1: send OTP
    await userEvent.type(screen.getByLabelText('Phone Number'), '+97300000000');
    fireEvent.submit(screen.getByRole('button', { name: 'Send OTP' }).closest('form')!);
    await waitFor(() => screen.getByLabelText('One-Time Password'));

    // Step 2: verify OTP
    await userEvent.type(screen.getByLabelText('One-Time Password'), '123456');
    fireEvent.submit(screen.getByRole('button', { name: 'Verify & Sign In' }).closest('form')!);

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/en/dashboard');
    });
  });
});
