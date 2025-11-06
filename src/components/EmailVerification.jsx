import React, { useState } from 'react';
import { Mail, ArrowLeft } from 'lucide-react';
import { AuthLayout, AuthHeader, Button } from './SharedGoogleIcon';

const EmailVerification = ({ email, onBackToSignUp, onVerificationComplete }) => {
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);

  const handleCodeChange = (index, value) => {
    if (value && !/^\d$/.test(value)) {
      return;
    }

    if (value.length <= 1) {
      const newCode = [...verificationCode];
      newCode[index] = value;
      setVerificationCode(newCode);
      setError('');
      
      if (value && index < 5) {
        const nextInput = document.getElementById(`code-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !verificationCode[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    
    if (/^\d{6}$/.test(pastedData)) {
      const newCode = pastedData.split('');
      setVerificationCode(newCode);
      setError('');
      
      const lastInput = document.getElementById('code-5');
      lastInput?.focus();
    }
  };

  const handleVerify = async () => {
    const code = verificationCode.join('');
    
    if (code.length !== 6) {
      setError('Please enter the complete 6-digit verification code');
      return;
    }

    setIsLoading(true);
    setError('');
    
    setTimeout(() => {
      setIsLoading(false);
      
      if (code.length === 6) {
        onVerificationComplete();
      } else {
        setError('Invalid verification code. Please try again.');
        setVerificationCode(['', '', '', '', '', '']);
        const firstInput = document.getElementById('code-0');
        firstInput?.focus();
      }
    }, 1500);
  };

  const handleResendCode = () => {
    if (resendCooldown > 0) return;
    
    setResendCooldown(60);
    const interval = setInterval(() => {
      setResendCooldown(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    setVerificationCode(['', '', '', '', '', '']);
    setError('');
    
    const firstInput = document.getElementById('code-0');
    firstInput?.focus();
  };

  return (
    <AuthLayout>
      <AuthHeader 
        icon={Mail}
        title="Verify Your Email"
        subtitle={
          <span>
            We've sent a verification code to<br />
            <span className="font-semibold text-navy-900">{email}</span>
          </span>
        }
      />

      <div className="mb-8">
        <label className="block text-sm font-medium text-neutral-700 mb-4 text-center">
          Enter the 6-digit code
        </label>
        <div className="flex justify-center space-x-3" onPaste={handlePaste}>
          {verificationCode.map((digit, index) => (
            <input
              key={index}
              id={`code-${index}`}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleCodeChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-12 text-center text-xl font-semibold border-2 border-neutral-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-navy-500 transition-all text-navy-900"
              autoFocus={index === 0}
            />
          ))}
        </div>
        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm text-center">{error}</p>
          </div>
        )}
      </div>

      <Button onClick={handleVerify} disabled={isLoading || verificationCode.join('').length !== 6}>
        {isLoading ? 'Verifying...' : 'Verify Email'}
      </Button>

      <div className="text-center mt-6">
        <p className="text-sm text-neutral-600 mb-2">Didn't receive the code?</p>
        <button
          onClick={handleResendCode}
          disabled={resendCooldown > 0}
          className={`font-medium text-sm transition-colors ${
            resendCooldown > 0 
              ? 'text-neutral-400 cursor-not-allowed' 
              : 'text-navy-600 hover:text-navy-700'
          }`}
        >
          {resendCooldown > 0 
            ? `Resend Code (${resendCooldown}s)` 
            : 'Resend Code'
          }
        </button>
      </div>

      <button
        onClick={onBackToSignUp}
        className="mt-6 w-full flex items-center justify-center text-navy-600 hover:text-navy-700 font-medium text-sm transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Sign Up
      </button>
    </AuthLayout>
  );
};

export default EmailVerification;