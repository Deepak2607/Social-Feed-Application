import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AuthModal from '../components/AuthModal';
import { ArrowLeft } from 'lucide-react';

const SignUp: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-md w-full space-y-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="text-center">
          <Link to="/" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Feed
          </Link>
          
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
              <div className="w-5 h-5 bg-white rounded-full"></div>
            </div>
            <span className="text-2xl font-bold text-gray-900">foo-rum</span>
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900">Create your account</h2>
          <p className="mt-2 text-sm text-gray-600">
            Join the community and start sharing
          </p>
        </div>

        {/* Auth Modal Component */}
        <div className="bg-white rounded-2xl shadow-2xl p-6">
          <AuthModal 
            isOpen={true} 
            mode="signup" 
            onClose={() => {}} // Empty function since this is a page, not a modal
            isPage={true}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default SignUp;
