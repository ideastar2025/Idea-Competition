import React, { useState } from 'react';
import { Mail, Lock, User, ArrowLeft } from 'lucide-react';
import { AuthLayout, AuthHeader, InputField, Button } from './SharedGoogleIcon';

const ForgotPassword = ({ onBackToSignIn, onResetRequested }) => {
  const [formData, setFormData] = useState({
    email: '',
    username: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      onResetRequested(formData.email);
    }, 2000);
  };

  return (
    <AuthLayout>
      <AuthHeader 
        icon={Lock}
        title="Forgot Password"
        subtitle="Enter your email and username to reset your password"
      />

      <div className="space-y-6">
        <InputField
          label="Email Address"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="john@example.com"
          icon={Mail}
          error={errors.email}
        />

        <InputField
          label="Username"
          type="text"
          name="username"
          value={formData.username}
          onChange={handleInputChange}
          placeholder="Enter your username"
          icon={User}
          error={errors.username}
        />

        <Button onClick={handleSubmit} disabled={isLoading}>
          {isLoading ? 'Sending Reset Link...' : 'Send Reset Link'}
        </Button>
      </div>

      <button
        onClick={onBackToSignIn}
        className="mt-6 w-full flex items-center justify-center text-navy-600 hover:text-navy-500 font-medium text-sm transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Sign In
      </button>
    </AuthLayout>
  );
};

export default ForgotPassword;