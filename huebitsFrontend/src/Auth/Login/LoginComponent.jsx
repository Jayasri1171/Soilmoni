import React, { useState } from 'react';
import './LoginComponent.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const LoginComponent = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    userMail: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:3000/auth/login",
        {
          userEmail: formData.userMail,
          password: formData.password
        }
      );

      toast.success("Login Successful ✅");
      localStorage.setItem("token", response.data.user._id);
      // redirect after login
      navigate('/dashboard');

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login Failed ❌"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <h2 className="login-title">Welcome Back</h2>

        <form className="login-form" onSubmit={handleSubmit}>
          
          <div className="input-group">
            <label className="input-label">Email Address</label>
            <input
              type="email"
              name="userMail"
              placeholder="Enter your email"
              value={formData.userMail}
              onChange={handleChange}
              className="login-input"
              disabled={loading}
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className="login-input"
                disabled={loading}
                required
              />

              <span
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

        </form>

        <p className="signup-text">
          Don’t have an account?{" "}
          <span
            className="signup-link"
            onClick={() => navigate('/signup')}
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginComponent;
