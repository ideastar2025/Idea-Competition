import React, { useState } from 'react';
import SignUp from '../../components/SignUp';
import SignIn from '../../components/SignIn';
import EmailVerification from '../../components/EmailVerification';
import ForgotPassword from '../../components/ForgotPassword';
import ResetPassword from '../../components/ResetPassword';
import Success from '../../components/Success';
import CategorySelection from '../../components/CategorySelection';
import Dashboard from '../../pages/dashboard/Dashboard';
import ErrorBoundary from '../../components/ErrorBoundary';

const UserAuthentication = () => {
  const [currentPage, setCurrentPage] = useState('signup');
  const [userEmail, setUserEmail] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleSwitchToSignIn = () => setCurrentPage('signin');
  const handleSwitchToSignUp = () => {
    setCurrentPage('signup');
    setIsAuthenticated(false);
  };
  const handleForgotPassword = () => setCurrentPage('forgot');
  
  const handleEmailVerification = (email) => {
    setUserEmail(email);
    setCurrentPage('verification');
  };
  
  const handleResetRequested = (email) => {
    setUserEmail(email);
    setCurrentPage('reset');
  };
  
  const handleBackToSignUp = () => setCurrentPage('signup');
  
  // After email verification, go to category selection
  const handleVerificationComplete = () => {
    setCurrentPage('category-selection');
  };
  
  // After category selection, show success then dashboard
  const handleCategorySelected = (category) => {
    setSelectedCategory(category);
    setCurrentPage('verification-success');
  };
  
  const handleContinueToDashboard = () => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };
  
  // Sign in goes directly to dashboard (assumes category already selected)
  const handleSignInSuccess = (email) => {
    setUserEmail(email);
    setSelectedCategory('AI in Healthcare'); // In real app, fetch from backend
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };
  
  const handleResetComplete = () => {
    setCurrentPage('reset-success');
  };
  
  const handleLogout = () => {
    setCurrentPage('signin');
    setUserEmail('');
    setSelectedCategory('');
    setIsAuthenticated(false);
  };

  // If authenticated, show dashboard
  if (isAuthenticated && currentPage === 'dashboard') {
    return (
      <ErrorBoundary>
        <Dashboard 
          userEmail={userEmail} 
          selectedCategory={selectedCategory}
          onLogout={handleLogout} 
        />
      </ErrorBoundary>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'signup':
        return (
          <SignUp
            onSwitchToSignIn={handleSwitchToSignIn}
            onEmailVerification={handleEmailVerification}
          />
        );
      case 'signin':
        return (
          <SignIn
            onSwitchToSignUp={handleSwitchToSignUp}
            onSignInSuccess={handleSignInSuccess}
            onForgotPassword={handleForgotPassword}
          />
        );
      case 'forgot':
        return (
          <ForgotPassword
            onBackToSignIn={handleSwitchToSignIn}
            onResetRequested={handleResetRequested}
          />
        );
      case 'reset':
        return (
          <ResetPassword
            email={userEmail}
            onResetComplete={handleResetComplete}
            onBackToSignIn={handleSwitchToSignIn}
          />
        );
      case 'verification':
        return (
          <EmailVerification
            email={userEmail}
            onBackToSignUp={handleBackToSignUp}
            onVerificationComplete={handleVerificationComplete}
          />
        );
      case 'category-selection':
        return (
          <CategorySelection
            onCategorySelected={handleCategorySelected}
          />
        );
      case 'verification-success':
        return (
          <Success 
            onStartOver={handleContinueToDashboard} 
            message="Your email has been verified successfully!"
            buttonText="Continue to Dashboard"
          />
        );
      case 'reset-success':
        return (
          <Success 
            onStartOver={handleSwitchToSignIn} 
            message="Password reset successfully! You can now sign in with your new password."
            buttonText="Go to Sign In"
          />
        );
      default:
        return <SignUp onSwitchToSignIn={handleSwitchToSignIn} onEmailVerification={handleEmailVerification} />;
    }
  };

  return (
    <ErrorBoundary>
      {renderPage()}
    </ErrorBoundary>
  );
};

export default UserAuthentication;