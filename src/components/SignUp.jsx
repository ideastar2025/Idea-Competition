import React, { useState } from 'react';
import { Mail, Lock, User} from 'lucide-react';
import { AuthLayout, AuthHeader, InputField, Button, SocialAuthButtons } from './SharedGoogleIcon'; 

const SignUp = ({ onSwitchToSignIn, onEmailVerification }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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
    
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';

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
      onEmailVerification(formData.email);
    }, 2000);
  };

  const handleSocialAuth = (provider) => {
    console.log(`Authenticating with ${provider}...`);
    setTimeout(() => {
      alert(`${provider} authentication would be handled here`);
    }, 1000);
  };

  return (
    <AuthLayout>
      <AuthHeader 
        icon={User}
        title="Create Account"
        subtitle="Join us today and get started"
      />
      
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <InputField
            label="First Name"
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            placeholder="John"
            error={errors.firstName}
          />
          <InputField
            label="Last Name"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            placeholder="Doe"
            error={errors.lastName}
          />
        </div>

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
          label="Password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="Enter your password"
          icon={Lock}
          error={errors.password}
          showToggle={true}
          showValue={showPassword}
          onToggle={() => setShowPassword(!showPassword)}
        />

        <InputField
          label="Confirm Password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleInputChange}
          placeholder="Confirm your password"
          icon={Lock}
          error={errors.confirmPassword}
          showToggle={true}
          showValue={showConfirmPassword}
          onToggle={() => setShowConfirmPassword(!showConfirmPassword)}
        />

        <Button onClick={handleSubmit} disabled={isLoading}>
          {isLoading ? 'Creating Account...' : 'Create Account'}
        </Button>
      </div>

      <div className="mt-6">
        <SocialAuthButtons onSocialAuth={handleSocialAuth} />
      </div>

      <p className="mt-8 text-center text-sm text-neutral-600">
        Already have an account?{' '}
        <button
          onClick={onSwitchToSignIn}
          className="font-medium text-navy-600 hover:text-navy-700 transition-colors"
        >
          Sign in
        </button>
      </p>
    </AuthLayout>
  );
};

export default SignUp;