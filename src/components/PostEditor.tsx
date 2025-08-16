import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Post } from '../types';
import { 
  Bold, 
  Italic, 
  Underline, 
  List, 
  ListOrdered, 
  Hash, 
  Code, 
  Trash2, 
  Plus, 
  Mic, 
  Image, 
  Send 
} from 'lucide-react';

/**
 * Props interface for PostEditor component
 * @param onPostCreated - Callback function called when a new post is successfully created
 * @param onShowAuthModal - Callback function to show authentication modal for unauthenticated users
 */
interface PostEditorProps {
  onPostCreated: (post: Post) => void;
  onShowAuthModal: (mode: 'signin' | 'signup') => void;
}

/**
 * PostEditor component provides a rich text editor for creating new social media posts
 * Features include emoji selection, formatting toolbar, and authentication handling
 */
const PostEditor: React.FC<PostEditorProps> = ({ onPostCreated, onShowAuthModal }) => {
  // Post content and emoji selection state
  const [content, setContent] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('😊');
  
  // Authentication context to check user status
  const { user, isAuthenticated } = useAuth();

  // Available emojis for post mood selection
  const emojis = ['😊', '😢', '😎', '🤔', '🎉', '💪', '🔥', '❤️', '😴', '🤯'];

  /**
   * Handles formatting button clicks (currently unimplemented)
   * @param _format - The formatting action requested (bold, italic, etc.)
   */
  const handleFormatButton = (_format: string) => {
    // Silent - no alert, just do nothing
    // Future implementation can add actual formatting logic here
  };

  /**
   * Handles post publication
   * For unauthenticated users, shows auth modal
   * For authenticated users, creates and publishes the post
   */
  const handlePublish = () => {
    // Check if user is authenticated
    if (!isAuthenticated) {
      onShowAuthModal('signin');
      return;
    }

    // Validate that post has content
    if (!content.trim()) {
      return;
    }

    // Create new post object
    const newPost: Post = {
      id: `post-${Date.now()}`,
      content: content.trim(),
      author: user!,
      createdAt: new Date(),
      emoji: selectedEmoji,
      likes: 0,
      comments: 0,
      shares: 0
    };

    // Call parent callback to add post to feed
    onPostCreated(newPost);
    
    // Reset form state for next post
    setContent('');
    setSelectedEmoji('😊');
  };

  /**
   * Handles keyboard shortcuts for post creation
   * Ctrl+Enter publishes the post
   * @param e - Keyboard event
   */
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handlePublish();
    }
  };

  return (
    <motion.div 
      className="card p-6 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Formatting toolbar with various text formatting options */}
      <div className="flex items-center space-x-2 mb-4 pb-4 border-b border-gray-200">
        {/* Text format selector (paragraph, heading, etc.) */}
        <select className="px-3 py-1 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option>Paragraph</option>
          <option>Heading 1</option>
          <option>Heading 2</option>
        </select>
        
        {/* Bold formatting button */}
        <button 
          onClick={() => handleFormatButton('bold')}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
        >
          <Bold className="w-4 h-4" />
        </button>
        
        {/* Italic formatting button */}
        <button 
          onClick={() => handleFormatButton('italic')}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
        >
          <Italic className="w-4 h-4" />
        </button>
        
        {/* Underline formatting button */}
        <button 
          onClick={() => handleFormatButton('underline')}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
        >
          <Underline className="w-4 h-4" />
        </button>
        
        {/* Unordered list button */}
        <button 
          onClick={() => handleFormatButton('list')}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
        >
          <List className="w-4 h-4" />
        </button>
        
        {/* Ordered list button */}
        <button 
          onClick={() => handleFormatButton('ordered-list')}
          className="p-2 hover:bg-gray-200 rounded-md transition-colors"
        >
          <ListOrdered className="w-4 h-4" />
        </button>
        
        {/* Hash/tag button */}
        <button 
          onClick={() => handleFormatButton('hash')}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
        >
          <Hash className="w-4 h-4" />
        </button>
        
        {/* Code block button */}
        <button 
          onClick={() => handleFormatButton('code')}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
        >
          <Code className="w-4 h-4" />
        </button>
        
        {/* Clear/trash button - positioned on the right */}
        <button 
          onClick={() => handleFormatButton('clear')}
          className="p-2 hover:bg-red-100 text-red-600 rounded-md transition-colors ml-auto"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Main content input area */}
      <div className="relative mb-4">
        {/* Emoji selection grid */}
        <div className="flex items-start space-x-3">
          <div className="flex flex-wrap gap-2 mb-3">
            {emojis.map((emoji) => (
              <button
                key={emoji}
                onClick={() => setSelectedEmoji(emoji)}
                className={`text-2xl p-1 rounded-md transition-all ${
                  selectedEmoji === emoji 
                    ? 'bg-primary-100 ring-2 ring-primary-500' 
                    : 'hover:bg-gray-100'
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
        
        {/* Text input area for post content */}
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyPress}
          onFocus={() => !isAuthenticated && onShowAuthModal('signin')}
          placeholder="How are you feeling today?"
          className="input-field min-h-[120px] resize-none cursor-text"
        />
      </div>

      {/* Action buttons section */}
      <div className="flex items-center justify-between">
        {/* Left side - attachment and input options */}
        <div className="flex items-center space-x-2">
          {/* File attachment button */}
          <button 
            onClick={() => handleFormatButton('attach')}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
            title="Attach file"
          >
            <Plus className="w-4 h-4" />
          </button>
          
          {/* Voice input button */}
          <button 
            onClick={() => handleFormatButton('voice')}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
            title="Voice input"
          >
            <Mic className="w-4 h-4" />
          </button>
          
          {/* Image upload button */}
          <button 
            onClick={() => handleFormatButton('image')}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
            title="Upload image"
          >
            <Image className="w-4 h-4" />
          </button>
        </div>
        
        {/* Right side - publish button */}
        <motion.button
          onClick={handlePublish}
          disabled={!content.trim()}
          className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Send className="w-4 h-4" />
          <span>Publish</span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default PostEditor;
