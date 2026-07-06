import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, User } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const SignUp = () => {
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear errors when the user edits
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the Terms of Service';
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

    addToast('Account created successfully! Welcome to Striker.', 'success');
    navigate('/login');
  };

  // Basic password strength logic
  const getPasswordStrength = () => {
    const pw = formData.password;
    if (!pw) return { text: '', color: '' };
    if (pw.length < 6) return { text: 'Too Short', color: 'text-red-500' };
    
    let strength = 0;
    if (/[A-Z]/.test(pw)) strength++;
    if (/[0-9]/.test(pw)) strength++;
    if (/[^A-Za-z0-9]/.test(pw)) strength++;

    if (strength === 3) return { text: 'Strong', color: 'text-emerald-500' };
    if (strength >= 1) return { text: 'Medium', color: 'text-amber-500' };
    return { text: 'Weak', color: 'text-red-400' };
  };

  const pwStrength = getPasswordStrength();

  return (
    <div className="flex justify-center items-center py-10 transition-colors duration-300 animate-slide-up">
      <div className="bg-bg-card border border-border-card p-8 md:p-10 rounded-xl w-full max-w-[440px] shadow-lg">
        <h2 className="text-2xl font-bold text-text-main text-center mb-1">Create Account</h2>
        <p className="text-text-muted text-center text-sm mb-8">Join Striker to get exclusive updates and premium features</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          {/* Full Name field */}
          <div className="flex flex-col gap-1.5 animate-slide-up stagger-1">
            <label htmlFor="name" className="text-xs font-semibold text-text-main">Full Name</label>
            <div className="relative flex items-center">
              <User className="absolute left-3.5 text-text-muted" size={18} />
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter Full Name"
                className={`w-full pl-11 pr-4 py-2.5 bg-bg-base border ${
                  errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-border-card focus:border-brand-primary'
                } text-text-main rounded-lg text-sm focus:outline-none transition-colors`}
              />
            </div>
            {errors.name && (
              <span className="text-[11px] text-red-500 font-semibold">{errors.name}</span>
            )}
          </div>

          {/* Email Address field */}
          <div className="flex flex-col gap-1.5 animate-slide-up stagger-2">
            <label htmlFor="email" className="text-xs font-semibold text-text-main">Email Address</label>
            <div className="relative flex items-center">
              <Mail className="absolute left-3.5 text-text-muted" size={18} />
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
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
          <div className="flex flex-col gap-1.5 animate-slide-up stagger-3">
            <div className="flex justify-between items-center">
              <label htmlFor="password" className="text-xs font-semibold text-text-main">Password</label>
              {pwStrength.text && (
                <span className={`text-[10px] font-bold uppercase tracking-wider ${pwStrength.color}`}>
                  Strength: {pwStrength.text}
                </span>
              )}
            </div>
            <div className="relative flex items-center">
              <Lock className="absolute left-3.5 text-text-muted" size={18} />
              <input
                type="password"
                id="password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className={`w-full pl-11 pr-4 py-2.5 bg-bg-base border ${
                  errors.password ? 'border-red-500/50 focus:border-red-500' : 'border-border-card focus:border-brand-primary'
                } text-text-main rounded-lg text-sm focus:outline-none transition-colors`}
              />
            </div>
            {errors.password && (
              <span className="text-[11px] text-red-500 font-semibold">{errors.password}</span>
            )}
          </div>

          {/* Confirm Password field */}
          <div className="flex flex-col gap-1.5 animate-slide-up stagger-4">
            <label htmlFor="confirmPassword" className="text-xs font-semibold text-text-main">Confirm Password</label>
            <div className="relative flex items-center">
              <Lock className="absolute left-3.5 text-text-muted" size={18} />
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                className={`w-full pl-11 pr-4 py-2.5 bg-bg-base border ${
                  errors.confirmPassword ? 'border-red-500/50 focus:border-red-500' : 'border-border-card focus:border-brand-primary'
                } text-text-main rounded-lg text-sm focus:outline-none transition-colors`}
              />
            </div>
            {errors.confirmPassword && (
              <span className="text-[11px] text-red-500 font-semibold">{errors.confirmPassword}</span>
            )}
          </div>

          {/* Terms checkbox field */}
          <div className="flex flex-col gap-1 mt-2 animate-slide-up stagger-5">
            <div className="flex items-start gap-2.5 text-xs text-text-muted">
              <input
                type="checkbox"
                id="agreeTerms"
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleChange}
                className="mt-0.5"
              />
              <label htmlFor="agreeTerms">
                I agree to the <a href="#terms" className="text-brand-primary hover:underline">Terms of Service</a> & <a href="#privacy" className="text-brand-primary hover:underline">Privacy Policy</a>
              </label>
            </div>
            {errors.agreeTerms && (
              <span className="text-[11px] text-red-500 font-semibold mt-1">{errors.agreeTerms}</span>
            )}
          </div>

          <button type="submit" className="bg-brand-primary hover:bg-brand-primary-hover text-white py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] hover:shadow-[0_8px_20px_-6px_rgba(99,102,241,0.4)] shadow-sm mt-3 animate-slide-up stagger-6 cursor-pointer">
            Sign Up
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-text-muted border-t border-border-card/50 pt-5">
          Already have an account? <Link to="/login" className="text-brand-primary font-semibold hover:underline">Log in here</Link>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
