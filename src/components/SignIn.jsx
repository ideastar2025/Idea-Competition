import React, { useState } from 'react';
import { Mail, Lock} from 'lucide-react';
import { AuthLayout, AuthHeader, InputField, Button, SocialAuthButtons } from './SharedGoogleIcon';

const SignIn = ({ onSwitchToSignUp, onSignInSuccess, onForgotPassword }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.password) newErrors.password = 'Password is required';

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
    
    // Simulate API call - check credentials
    setTimeout(() => {
      setIsLoading(false);
      
      // For demo: accept any email/password combo for now
      // In real app, you'd validate against backend
      if (formData.email && formData.password) {
        onSignInSuccess(formData.email); // Pass email to parent
      } else {
        setErrors({ password: 'Invalid credentials' });
      }
    }, 2000);
  };

  const handleSocialAuth = (provider) => {
    console.log(`Authenticating with ${provider}...`);
    setTimeout(() => {
      // Simulate successful social auth
      onSignInSuccess('user@' + provider.toLowerCase() + '.com');
    }, 1000);
  };

  return (
    <AuthLayout>
      <AuthHeader 
        icon={Lock}
        title="Welcome Back"
        subtitle="Sign in to your account"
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

        <div className="flex items-center justify-between">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 text-navy-600 focus:ring-navy-500 border-gray-300 rounded"
            />
            <span className="ml-2 block text-sm text-gray-700">Remember me</span>
          </label>
          <button
            type="button"
            onClick={onForgotPassword}
            className="text-sm font-medium text-navy-600 hover:text-navy-500 transition-colors"
          >
            Forgot password?
          </button>
        </div>

        <Button onClick={handleSubmit} disabled={isLoading} className='text-black'>
          {isLoading ? 'Signing In...' : 'Sign In'}
        </Button>
      </div>

      <div className="mt-6">
        <SocialAuthButtons onSocialAuth={handleSocialAuth} />
      </div>

      <p className="mt-8 text-center text-sm text-gray-600">
        Don't have an account?{' '}
        <button
          onClick={onSwitchToSignUp}
          className="font-medium text-navy-600 hover:text-navy-500 transition-colors"
        >
          Sign up
        </button>
      </p>
    </AuthLayout>
  );
};

export default SignIn;