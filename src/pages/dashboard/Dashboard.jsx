import React from 'react';
import MainDashboard from './mainDashboard';

const Dashboard = ({ userEmail, onLogout }) => {
  return <MainDashboard userEmail={userEmail} onLogout={onLogout} />;
};

export default Dashboard;