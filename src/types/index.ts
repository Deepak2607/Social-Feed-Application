export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

export interface Post {
  id: string;
  content: string;
  author: User;
  createdAt: Date;
  emoji?: string;
  likes: number;
  comments: number;
  shares: number;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

export interface PostEditorProps {
  onPostCreated: (post: Post) => void;
}

export interface PostCardProps {
  post: Post;
  onLike: (postId: string) => void;
  onComment: (postId: string) => void;
  onShare: (postId: string) => void;
}
