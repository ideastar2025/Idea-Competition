import React from "react";
import { Eye, EyeOff, Github } from 'lucide-react';

export const AuthLayout = ({ children }) => (
  <div className="min-h-screen bg-gradient-navy flex items-center justify-center px-4 py-8 relative overflow-hidden">
    {/* Animated background elements */}
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-electric-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-navy-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
    </div>
    
    <div className="relative bg-white/98 backdrop-blur-xl rounded-3xl shadow-elevated-lg w-full max-w-md p-8 border border-white/20">
      {children}
    </div>
  </div>
);

export const AuthHeader = ({ icon: Icon, title, subtitle }) => (
  <div className="text-center mb-8">
    <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-navy-500/50 relative">
      <Icon className="w-8 h-8 text-white" />
      <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-400 rounded-full animate-ping"></div>
      <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-400 rounded-full"></div>
    </div>
    <h1 className="text-3xl font-bold text-navy-900 mb-2">{title}</h1>
    <div className="text-slate-600">{subtitle}</div>
  </div>
);

export const InputField = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  icon: Icon,
  error,
  showToggle,
  onToggle,
  showValue,
  className = "",
}) => (
  <div className={className}>
    <label className="block text-sm font-semibold text-slate-700 mb-2">
      {label}
    </label>
    <div className="relative group">
      {Icon && (
        <Icon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-navy-600 transition-colors" />
      )}
      <input
        type={showToggle ? (showValue ? "text" : "password") : type}
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full ${Icon ? "pl-12" : "pl-4"} ${
          showToggle ? "pr-12" : "pr-4"
        } py-3.5 border-2 rounded-xl focus:ring-4 focus:ring-navy-200 focus:border-navy-500 transition-all text-slate-900 placeholder-slate-400 bg-white ${
          error 
            ? "border-error-500 bg-error-50 focus:ring-error-200 focus:border-error-500" 
            : "border-slate-200 hover:border-slate-300"
        }`}
        placeholder={placeholder}
      />
      {showToggle && (
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-navy-600 transition-colors"
        >
          {showValue ? (
            <EyeOff className="w-5 h-5" />
          ) : (
            <Eye className="w-5 h-5" />
          )}
        </button>
      )}
      
      {/* Animated border on focus */}
      <div className="absolute inset-0 rounded-xl bg-gradient-primary opacity-0 group-focus-within:opacity-10 transition-opacity pointer-events-none"></div>
    </div>
    {error && (
      <div className="mt-2 flex items-start space-x-2 animate-shake">
        <svg className="w-4 h-4 text-error-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
        </svg>
        <p className="text-error-600 text-sm font-medium">{error}</p>
      </div>
    )}
  </div>
);

export const Button = ({
  children,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  className = "",
}) => {
  const baseClasses =
    "w-full py-3.5 px-6 rounded-xl font-semibold focus:ring-4 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95 relative overflow-hidden group";

  const variants = {
    primary:
      "bg-gradient-primary text-white shadow-lg shadow-navy-500/50 hover:shadow-xl hover:shadow-navy-500/60 focus:ring-navy-300 hover:-translate-y-0.5",
    secondary:
      "border-2 border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:border-navy-400 focus:ring-navy-300 shadow-sm hover:shadow-md",
    text: "text-slate-600 hover:text-navy-600 shadow-none hover:bg-slate-100",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {/* Shimmer effect on hover */}
      {variant === "primary" && (
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
      )}
      <span className="relative z-10">{children}</span>
    </button>
  );
};

export const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
);

export const SocialAuthButtons = ({ onSocialAuth }) => (
  <>
    <div className="relative my-6">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t-2 border-slate-200" />
      </div>
      <div className="relative flex justify-center text-sm">
        <span className="px-4 bg-white text-slate-500 font-semibold">Or continue with</span>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-4">
      <button
        onClick={() => onSocialAuth("Google")}
        className="group inline-flex justify-center items-center py-3.5 px-4 rounded-xl border-2 border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-navy-300 focus:ring-4 focus:ring-navy-200 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-95"
      >
        <GoogleIcon />
        <span className="ml-2 group-hover:text-navy-700 transition-colors">Google</span>
      </button>

      <button
        onClick={() => onSocialAuth("GitHub")}
        className="group inline-flex justify-center items-center py-3.5 px-4 rounded-xl border-2 border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-navy-300 focus:ring-4 focus:ring-navy-200 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-95"
      >
        <Github className="w-5 h-5 group-hover:text-navy-700 transition-colors" />
        <span className="ml-2 group-hover:text-navy-700 transition-colors">GitHub</span>
      </button>
    </div>
  </>
);