import React, { useState } from 'react';
import './SignupComponent.css';
import axios from 'axios';
import { toast } from 'react-toastify';

const SignupComponent = () => {
  const [formData, setFormData] = useState({
    userEmail: '',
    password: '',
    confirmPassword: '',
    systemConnect: '',
    address: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Handle signup logic here
    try {
      const response = await axios.post("http://localhost:3000/auth/register", formData);
      if (response.status == 201) {
        toast.success("signup successFully");
      }
    }
    catch (error) {
      toast.warn("Signup Fail");
    }
    console.log('Signup submitted:', formData);
  };

  return (
    <div className="signup-wrapper">
      <div className="signup-container">
        <h2 className="signup-title">Create Account</h2>

        <form className="signup-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Email Address</label>
            <input
              type="email"
              name="userEmail"
              placeholder="Enter your email"
              value={formData.userEmail}
              onChange={handleChange}
              className="signup-input"
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              className="signup-input"
              required
            />
          </div>

          {/* <div className="input-group">
            <label className="input-label">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="signup-input"
              required
            />
          </div> */}

          <div className="input-group">
            <label className="input-label">Device Name</label>
            <input
              type="text"
              name="systemConnect"
              placeholder="Enter device name"
              value={formData.systemConnect}
              onChange={handleChange}
              className="signup-input"
            />
          </div>

          <div className="input-group">
            <label className="input-label">Address</label>
            <textarea
              name="address"
              placeholder="Enter your address"
              value={formData.address}
              onChange={handleChange}
              className="signup-textarea"
            />
          </div>

          <button type="submit" className="signup-button">
            Create Account
          </button>
        </form>

        {/* <p className="login-text">
          Already have an account? <span className="login-link">Login</span>
        </p> */}
      </div>
    </div>
  );
};

export default SignupComponent;