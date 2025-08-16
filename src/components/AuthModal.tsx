import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { X, Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

/**
 * Props interface for AuthModal component
 * @param isOpen - Controls visibility of the modal
 * @param onClose - Callback function to close the modal
 * @param mode - Authentication mode: 'signin' or 'signup'
 * @param isPage - Whether component is used as a page (true) or modal (false)
 */
interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'signin' | 'signup';
  isPage?: boolean;
}

/**
 * AuthModal component provides unified authentication interface
 * Can be used as both a modal overlay and a standalone page
 * Handles sign-in, sign-up, and demo account functionality
 */
const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, mode, isPage = false }) => {
  // Form state management
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  // UI state management
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentMode, setCurrentMode] = useState(mode);
  
  // Authentication context and navigation
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  /**
   * Handles form input changes
   * Updates the corresponding field in formData state
   * @param e - Change event from input elements
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  /**
   * Handles successful authentication
   * Navigates to feed if used as page, closes modal if used as modal
   * Resets form data for next use
   */
  const handleAuthSuccess = () => {
    if (isPage) {
      navigate('/');
    } else {
      onClose();
    }
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
  };

  /**
   * Handles form submission for both sign-in and sign-up
   * Validates form data and calls appropriate authentication function
   * @param e - Form submission event
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      let success = false;
      
      if (currentMode === 'signin') {
        // Attempt to sign in with provided credentials
        success = await login(formData.email, formData.password);
      } else {
        // Validate password confirmation for sign-up
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          setIsLoading(false);
          return;
        }
        // Attempt to create new account
        success = await signup(formData.email, formData.password, formData.name);
      }

      if (success) {
        handleAuthSuccess();
      } else {
        // Show appropriate error message based on mode
        setError(currentMode === 'signin' ? 'Invalid email or password' : 'Email already exists or registration failed');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handles quick login with predefined demo/test accounts
   * Automatically fills form and attempts authentication
   * @param email - Predefined email address
   * @param password - Predefined password
   */
  const handleQuickLogin = async (email: string, password: string) => {
    setFormData(prev => ({ ...prev, email, password }));
    setIsLoading(true);
    setError('');

    try {
      const success = await login(email, password);
      if (success) {
        handleAuthSuccess();
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Switches between sign-in and sign-up modes
   * Resets form data and error state when switching
   */
  const switchMode = () => {
    setCurrentMode(currentMode === 'signin' ? 'signup' : 'signin');
    setError('');
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
  };

  // Render form content (shared between modal and page)
  const renderForm = () => (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Error message display */}
      {error && (
        <motion.div
          className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          {error}
        </motion.div>
      )}

      {/* Name input field (only for sign-up mode) */}
      {currentMode === 'signup' && (
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Full Name
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required={currentMode === 'signup'}
              value={formData.name}
              onChange={handleChange}
              className="input-field pl-10"
              placeholder="Enter your full name"
            />
          </div>
        </div>
      )}

      {/* Email input field */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          Email address
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="input-field pl-10"
            placeholder="Enter your email"
          />
        </div>
      </div>

      {/* Password input field */}
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
          Password
        </label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            required
            value={formData.password}
            onChange={handleChange}
            className="input-field pl-10 pr-10"
            placeholder={currentMode === 'signin' ? 'Enter your password' : 'Create a password'}
          />
          {/* Password visibility toggle button */}
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Confirm password field (only for sign-up mode) */}
      {currentMode === 'signup' && (
        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
            Confirm Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              autoComplete="new-password"
              required={currentMode === 'signup'}
              value={formData.confirmPassword}
              onChange={handleChange}
              className="input-field pl-10 pr-10"
              placeholder="Confirm your password"
            />
            {/* Confirm password visibility toggle button */}
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>
      )}

      {/* Action buttons section */}
      <div className="space-y-3 pt-4">
        {/* Primary submit button */}
        <motion.button
          type="submit"
          disabled={isLoading}
          className="btn-primary w-full flex items-center justify-center disabled:opacity-50"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            currentMode === 'signin' ? 'Sign In' : 'Create Account'
          )}
        </motion.button>

        {/* Quick login buttons (only for sign-in mode) */}
        {currentMode === 'signin' && (
          <div className="space-y-2">
            {/* Demo account button */}
            <motion.button
              type="button"
              onClick={() => handleQuickLogin('demo@example.com', 'password123')}
              disabled={isLoading}
              className="btn-secondary w-full"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Try Demo Account
            </motion.button>
            
            {/* Test account button */}
            <motion.button
              type="button"
              onClick={() => handleQuickLogin('test@user.com', 'testpass')}
              disabled={isLoading}
              className="btn-secondary w-full"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Try Test Account
            </motion.button>
          </div>
        )}
      </div>

      {/* Mode switching link */}
      <div className="text-center">
        <p className="text-sm text-gray-600">
          {currentMode === 'signin' ? "Don't have an account? " : "Already have an account? "}
          <button
            type="button"
            onClick={switchMode}
            className="font-medium text-primary-600 hover:text-primary-500 transition-colors"
          >
            {currentMode === 'signin' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </div>
    </form>
  );

  // If used as a page, always render; if used as modal, respect isOpen prop
  if (isPage && !isOpen) {
    return null;
  }

  // For page usage, render without modal wrapper
  if (isPage) {
    return (
      <div className="w-full">
        {/* Page header with title and description */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {currentMode === 'signin' ? 'Welcome back' : 'Create your account'}
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            {currentMode === 'signin' 
              ? 'Sign in to continue' 
              : 'Join the community and start sharing'
            }
          </p>
        </div>
        {/* Render the authentication form */}
        {renderForm()}
      </div>
    );
  }

  // For modal usage, render with modal wrapper and overlay
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            {/* Modal header with logo and close button */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
                <span className="text-xl font-bold text-gray-900">foo-rum</span>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal content with title and form */}
            <div className="p-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {currentMode === 'signin' ? 'Welcome back' : 'Create your account'}
                </h2>
                <p className="text-sm text-gray-600 mt-2">
                  {currentMode === 'signin' 
                    ? 'Sign in to continue' 
                    : 'Join the community and start sharing'
                  }
                </p>
              </div>
              {/* Render the authentication form */}
              {renderForm()}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;
