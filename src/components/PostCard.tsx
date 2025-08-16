import React from 'react';
import { motion } from 'framer-motion';
import { Post } from '../types';
import { Heart, MessageCircle, Share2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

/**
 * Props interface for PostCard component
 * @param post - The post data to display
 * @param onLike - Callback function for like interactions
 * @param onComment - Callback function for comment interactions
 * @param onShare - Callback function for share interactions
 * @param onShowAuthModal - Callback function to show authentication modal
 */
interface PostCardProps {
  post: Post;
  onLike: (postId: string) => void;
  onComment: (postId: string) => void;
  onShare: (postId: string) => void;
  onShowAuthModal: (mode: 'signin' | 'signup') => void;
}

/**
 * PostCard component displays individual social media posts
 * Handles user interactions like like, comment, and share
 * Shows authentication modal for unauthenticated users
 */
const PostCard: React.FC<PostCardProps> = ({ post, onLike, onComment, onShare, onShowAuthModal }) => {
  // Authentication context to check user status
  const { isAuthenticated } = useAuth();

  /**
   * Formats the time difference between post creation and current time
   * Returns human-readable strings like "5 mins ago", "2 hours ago"
   * @param date - The post creation date
   * @returns Formatted time string
   */
  const formatTimeAgo = (date: Date): string => {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return `${diffInSeconds} secs ago`;
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} mins ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
  };

  /**
   * Handles user interactions with posts (like, comment, share)
   * For unauthenticated users, shows authentication modal
   * For authenticated users, calls the appropriate callback function
   * @param action - The type of interaction (like, comment, or share)
   */
  const handleInteraction = (action: 'like' | 'comment' | 'share') => {
    if (!isAuthenticated) {
      onShowAuthModal('signin');
      return;
    }

    // Route to appropriate handler based on action type
    switch (action) {
      case 'like':
        onLike(post.id);
        break;
      case 'comment':
        onComment(post.id);
        break;
      case 'share':
        onShare(post.id);
        break;
    }
  };

  return (
    <motion.div 
      className="card p-6 mb-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -2 }}
    >
      {/* User information section with avatar and details */}
      <div className="flex items-center space-x-3 mb-4">
        {/* User avatar - shows first letter if no image available */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-semibold">
          {post.author.avatar ? (
            <img 
              src={post.author.avatar} 
              alt={post.author.name}
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            post.author.name.charAt(0).toUpperCase()
          )}
        </div>
        {/* User name and post timestamp */}
        <div>
          <h3 className="font-semibold text-gray-900">{post.author.name}</h3>
          <p className="text-sm text-gray-500">{formatTimeAgo(post.createdAt)}</p>
        </div>
      </div>

      {/* Post content section with emoji and text */}
      <div className="mb-4">
        <div className="flex items-start space-x-3">
          {/* Post mood emoji */}
          <span className="text-3xl">{post.emoji}</span>
          {/* Post text content */}
          <p className="text-gray-800 leading-relaxed flex-1">{post.content}</p>
        </div>
      </div>

      {/* Interactive buttons for like, comment, and share */}
      <div className="flex items-center space-x-6 pt-4 border-t border-gray-100">
        {/* Like button with heart icon and count */}
        <motion.button
          onClick={() => handleInteraction('like')}
          className="flex items-center space-x-2 text-gray-600 hover:text-red-500 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Heart className="w-5 h-5" />
          <span>{post.likes}</span>
        </motion.button>
        
        {/* Comment button with speech bubble icon and count */}
        <motion.button
          onClick={() => handleInteraction('comment')}
          className="flex items-center space-x-2 text-gray-600 hover:text-blue-500 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <MessageCircle className="w-5 h-5" />
          <span>{post.comments}</span>
        </motion.button>
        
        {/* Share button with upload icon (no count displayed) */}
        <motion.button
          onClick={() => handleInteraction('share')}
          className="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Share2 className="w-5 h-5" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default PostCard;
