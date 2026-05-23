import React, { useState } from 'react';
import { useOutletContext, useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { sendOtp, validateOtp } from '../../services/otp';
import OtpTimer from '../../components/OtpTimer';

type RecoverContextType = {
  isVerified: boolean;
  setIsVerified: React.Dispatch<React.SetStateAction<boolean>>;
  resetToken: string | null;
  setResetToken: React.Dispatch<React.SetStateAction<string | null>>;
};

// email schmea for the otp
const sendOtpSchema = z.object({
  email: z.string().email("Invalid email format").trim().toLowerCase(),
});

// otp schema for verifying it
const verifyOtpSchema = z.object({
  otp: z.string().trim().length(6, "OTP must be exactly 6 characters"),
});
 
type SendOtpFormData = z.infer<typeof sendOtpSchema>;
type VerifyOtpFormData = z.infer<typeof verifyOtpSchema>;

// Verify Component for sending OTP and verifying it
const VerifyComponent: React.FC = () => {
  // use the outlet context 
  const { setIsVerified, setResetToken } = useOutletContext<RecoverContextType>();
  const navigate = useNavigate();

  // values used as response flag, expiresAt is the response
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [expiresAt, setExpiresAt] = useState<string | null>(null);

  // react hook form for the entering the email, getValues is used so that we can show it in another form too
  const {
    register: registerSendOtp,
    handleSubmit: handleSendOtpSubmit,
    formState: { errors: sendOtpErrors },
    getValues: getSendOtpValues
  } = useForm<SendOtpFormData>({
    resolver: zodResolver(sendOtpSchema),
  });

  // react hook form for the entering the otp
  const {
    register: registerVerifyOtp,
    handleSubmit: handleVerifyOtpSubmit,
    formState: { errors: verifyOtpErrors },
  } = useForm<VerifyOtpFormData>({
    resolver: zodResolver(verifyOtpSchema),
  });

  const onSendOtp = async (data: SendOtpFormData) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await sendOtp(data.email);
      if( !response.success) throw new Error("Error sending otp please try again!");
      setExpiresAt(response.expiresAt);
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'An error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const onVerifyOtp = async (data: VerifyOtpFormData) => {
    setIsLoading(true);
    setError(null);
    try {
      const email = getSendOtpValues("email");
      const response = await validateOtp(email, data.otp);
      if (response.success) {
        setIsVerified(true);
        setResetToken(response.resetToken);
        navigate('/recover/resetPassword');
      } else {
        setError(response.message || 'Invalid OTP.');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'An error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800">Verify Identity</h2>
        <p className="mt-2 text-sm text-gray-600">
          Enter your email to receive a password reset OTP.
        </p>
      </div>
      {!expiresAt ? (
        <form onSubmit={handleSendOtpSubmit(onSendOtp)} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
            <input
              type="email"
              id="email"
              {...registerSendOtp("email")}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter your email"
            />
            {sendOtpErrors.email && (
              <p className="mt-1 text-sm text-red-600">{sendOtpErrors.email.message}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={isLoading || !!expiresAt}
            className={`w-full py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all ${isLoading || !!expiresAt ? 'opacity-50 cursor-not-allowed' : ''
              }`}
          >
            {isLoading ? 'Sending...' : 'Send OTP'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtpSubmit(onVerifyOtp)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              value={getSendOtpValues("email")}
              disabled
              className="mt-1 block w-full px-4 py-2 border border-gray-200 bg-gray-50 rounded-lg shadow-sm text-gray-500"
            />
          </div>
          <div>
            <label htmlFor="otp" className="block text-sm font-medium text-gray-700">Enter OTP</label>
            <input
              type="text"
              id="otp"
              {...registerVerifyOtp("otp")}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter 6-digit OTP"
            />
            {verifyOtpErrors.otp && (
              <p className="mt-1 text-sm text-red-600">{verifyOtpErrors.otp.message}</p>
            )}
          </div>
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={isLoading}
              className={`flex-1 py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all ${isLoading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
            >
              {isLoading ? 'Verifying...' : 'Verify OTP'}
            </button>
            <OtpTimer expiresAt={expiresAt} onExpire={() => setExpiresAt(null)} />
          </div>
        </form>
      )}

      {error && <div className="p-3 text-sm text-red-600 bg-red-50 rounded-lg text-center">{error}</div>}

    </div>
  );
};

export default VerifyComponent;
