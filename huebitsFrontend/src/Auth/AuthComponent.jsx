import React, { useState } from 'react';
import './AuthComponent.css';
import SignupComponent from './SignUp/SignupComponent';
import LoginComponent from './Login/LoginComponent';

const AuthComponent = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [activeTab, setActiveTab] = useState('login');

  return (
    <div className="auth-wrapper">
      <div className="auth-container">
        <div className="auth-header">
          <div className="auth-tabs">
            <button
              className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('login');
                setIsLogin(true);
              }}
            >
              Login
            </button>
            <button
              className={`auth-tab ${activeTab === 'signup' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('signup');
                setIsLogin(false);
              }}
            >
              Sign Up
            </button>
          </div>
        </div>
        
        <div className="auth-content">
          {isLogin ? <LoginComponent /> : <SignupComponent />}
        </div>
      </div>
    </div>
  );
};

export default AuthComponent;