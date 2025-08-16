import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import PostEditor from '../components/PostEditor';
import PostCard from '../components/PostCard';
import AuthModal from '../components/AuthModal';
import { Post } from '../types';
import { useAuth } from '../context/AuthContext';

const Feed: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [authModal, setAuthModal] = useState<{
    isOpen: boolean;
    mode: 'signin' | 'signup';
  }>({ isOpen: false, mode: 'signin' });
  const { isAuthenticated } = useAuth();

  // Sample posts for demonstration
  useEffect(() => {
    const samplePosts: Post[] = [
      {
        id: '1',
        content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
        author: {
          id: 'user-1',
          name: 'Theresa Webb',
          email: 'theresa@example.com',
          avatar: 'https://ui-avatars.com/api/?name=Theresa+Webb&background=3b82f6&color=fff'
        },
        createdAt: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
        emoji: '😢',
        likes: 12,
        comments: 3,
        shares: 1
      },
      {
        id: '2',
        content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
        author: {
          id: 'user-2',
          name: 'John Doe',
          email: 'john@example.com',
          avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=10b981&color=fff'
        },
        createdAt: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
        emoji: '✌️',
        likes: 8,
        comments: 2,
        shares: 0
      },
      {
        id: '3',
        content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
        author: {
          id: 'user-3',
          name: 'Jane Doe',
          email: 'jane@example.com',
          avatar: 'https://ui-avatars.com/api/?name=Jane+Doe&background=f59e0b&color=fff'
        },
        createdAt: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
        emoji: '💀',
        likes: 15,
        comments: 5,
        shares: 2
      }
    ];
    setPosts(samplePosts);
  }, []);

  const handlePostCreated = (newPost: Post) => {
    setPosts(prevPosts => [newPost, ...prevPosts]);
  };

  const handleShowAuthModal = (mode: 'signin' | 'signup') => {
    setAuthModal({ isOpen: true, mode });
  };

  const handleCloseAuthModal = () => {
    setAuthModal({ isOpen: false, mode: 'signin' });
  };

  const handleLike = (postId: string) => {
    if (!isAuthenticated) {
      handleShowAuthModal('signin');
      return;
    }
    
    // Update post likes
    setPosts(prevPosts => 
      prevPosts.map(post => 
        post.id === postId 
          ? { ...post, likes: post.likes + 1 }
          : post
      )
    );
  };

  const handleComment = (_postId: string) => {
    if (!isAuthenticated) {
      handleShowAuthModal('signin');
      return;
    }
    
    // Do not increment comment count - functionality not implemented
    // Just show that user is authenticated and can comment
  };

  const handleShare = (_postId: string) => {
    if (!isAuthenticated) {
      handleShowAuthModal('signin');
      return;
    }
    
    // Do not increment share count - functionality not implemented
    // Just show that user is authenticated and can share
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <PostEditor 
            onPostCreated={handlePostCreated}
            onShowAuthModal={handleShowAuthModal}
          />
        </motion.div>

        {/* Feed */}
        <div className="space-y-6">
          <AnimatePresence>
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <PostCard
                  post={post}
                  onLike={handleLike}
                  onComment={handleComment}
                  onShare={handleShare}
                  onShowAuthModal={handleShowAuthModal}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {posts.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No posts yet</h3>
            <p className="text-gray-600">Be the first to share something!</p>
          </motion.div>
        )}
      </main>

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModal.isOpen}
        mode={authModal.mode}
        onClose={handleCloseAuthModal}
      />
    </div>
  );
};

export default Feed;
