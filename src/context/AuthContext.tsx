import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthContextType } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Test accounts as specified in requirements
const TEST_ACCOUNTS = [
  { email: 'demo@example.com', password: 'password123', name: 'Demo User' },
  { email: 'test@user.com', password: 'testpass', name: 'Test User' }
];

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Check for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('foo-rum-user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('foo-rum-user');
      }
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const testAccount = TEST_ACCOUNTS.find(
      account => account.email === email && account.password === password
    );
    
    if (testAccount) {
      const user: User = {
        id: `user-${Date.now()}`,
        email: testAccount.email,
        name: testAccount.name,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(testAccount.name)}&background=3b82f6&color=fff`
      };
      
      setUser(user);
      localStorage.setItem('foo-rum-user', JSON.stringify(user));
      return true;
    }
    
    return false;
  };

  const signup = async (email: string, _password: string, name: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Check if email already exists
    if (TEST_ACCOUNTS.some(account => account.email === email)) {
      return false;
    }
    
    const user: User = {
      id: `user-${Date.now()}`,
      email,
      name,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=3b82f6&color=fff`
    };
    
    setUser(user);
    localStorage.setItem('foo-rum-user', JSON.stringify(user));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('foo-rum-user');
  };

  const value: AuthContextType = {
    user,
    login,
    signup,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
