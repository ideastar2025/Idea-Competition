import React from 'react';
import { AuthLayout, Button } from './SharedGoogleIcon';
import { Sparkles } from 'lucide-react';

const Success = ({ onStartOver, message, buttonText }) => {
  return (
    <AuthLayout>
      <div className="text-center">
        <div className="relative w-24 h-24 mx-auto mb-6">
          <div className="w-24 h-24 bg-gradient-to-br from-success-400 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl animate-bounce">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="absolute -top-2 -right-2">
            <Sparkles className="w-8 h-8 text-accent-500 animate-pulse" />
          </div>
          <div className="absolute -bottom-2 -left-2">
            <Sparkles className="w-6 h-6 text-secondary-500 animate-pulse" style={{ animationDelay: '0.5s' }} />
          </div>
        </div>
        
        <h1 className="text-4xl font-bold text-neutral-900 mb-4 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
          Success!
        </h1>
        
        <div className="bg-gradient-to-br from-success-50 to-emerald-50 border-2 border-success-300 rounded-2xl p-6 mb-8">
          <p className="text-neutral-700 text-lg leading-relaxed">
            {message || "Your account has been successfully created and verified. You're all set to get started!"}
          </p>
        </div>
        
        <Button onClick={onStartOver} className="mb-4 shadow-xl">
          {buttonText || 'Continue'}
        </Button>
        
        <div className="flex items-center justify-center space-x-2 text-sm text-neutral-500">
          <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse"></div>
          <span>Account verified successfully</span>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Success;