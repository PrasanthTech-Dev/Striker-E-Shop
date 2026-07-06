import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, Eye, EyeOff } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Login = () => {
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!email) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      addToast('Please fix the validation errors.', 'error');
      return;
    }

    addToast('Logged in successfully!', 'success');
    navigate('/');
  };

  return (
    <div className="flex justify-center items-center py-10 transition-colors duration-300 animate-slide-up">
      <div className="bg-bg-card border border-border-card p-8 md:p-10 rounded-xl w-full max-w-[440px] shadow-lg">
        <h2 className="text-2xl font-bold text-text-main text-center mb-1">Welcome Back</h2>
        <p className="text-text-muted text-center text-sm mb-8">Log in to access your Striker account</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
          {/* Email field */}
          <div className="flex flex-col gap-2 animate-slide-up stagger-1">
            <label htmlFor="email" className="text-xs font-semibold text-text-main">Email</label>
            <div className="relative flex items-center">
              <Mail className="absolute left-3.5 text-text-muted" size={18} />
              <input
                type="email"
                id="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors(prev => ({ ...prev, email: null }));
                }}
                placeholder="name@domain.com"
                className={`w-full pl-11 pr-4 py-2.5 bg-bg-base border ${
                  errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-border-card focus:border-brand-primary'
                } text-text-main rounded-lg text-sm focus:outline-none transition-colors`}
              />
            </div>
            {errors.email && (
              <span className="text-[11px] text-red-500 font-semibold">{errors.email}</span>
            )}
          </div>

          {/* Password field */}
          <div className="flex flex-col gap-2 animate-slide-up stagger-2">
            <div className="flex justify-between items-center">
              <label htmlFor="password" className="text-xs font-semibold text-text-main">Password</label>
              <a href="#forgot" className="text-[11px] text-brand-primary hover:underline">Forgot password?</a>
            </div>
            <div className="relative flex items-center">
              <Lock className="absolute left-3.5 text-text-muted" size={18} />
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors(prev => ({ ...prev, password: null }));
                }}
                placeholder="••••••••"
                className={`w-full pl-11 pr-11 py-2.5 bg-bg-base border ${
                  errors.password ? 'border-red-500/50 focus:border-red-500' : 'border-border-card focus:border-brand-primary'
                } text-text-main rounded-lg text-sm focus:outline-none transition-colors`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 text-text-muted flex items-center justify-center hover:text-text-main hover:scale-110 active:scale-90 transition-all duration-200 cursor-pointer"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && (
              <span className="text-[11px] text-red-500 font-semibold">{errors.password}</span>
            )}
          </div>

          <button type="submit" className="bg-brand-primary hover:bg-brand-primary-hover text-white py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] hover:shadow-[0_8px_20px_-6px_rgba(99,102,241,0.4)] shadow-sm mt-2 animate-slide-up stagger-3 cursor-pointer">
            Log In
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-text-muted border-t border-border-card/50 pt-5">
          Don't have an account? <Link to="/signup" className="text-brand-primary font-semibold hover:underline">Create one now</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
