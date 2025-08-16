# Foo-rum Social Feed App

A modern social feed application built with React, TypeScript, and TailwindCSS.

## 🚀 Features

- **Feed Management**: Create, view, and interact with social posts
- **Rich Post Editor**: Text input with emoji selection and formatting toolbar
- **Real-time Interactions**: Like, comment, and share posts with immediate updates
- **User Authentication**: Complete sign-in/sign-up system with session management
- **Responsive Design**: Mobile-first approach with smooth animations

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: TailwindCSS with custom design system
- **Animations**: Framer Motion for smooth transitions
- **Icons**: Lucide React for consistent iconography
- **Build Tool**: Vite for fast development and building

## 📱 Pages & Functionality

### **Feed Page (`/`)**
- Post editor with emoji picker and formatting tools
- Social feed displaying posts with user information
- Interactive like, comment, and share buttons
- Real-time updates for new posts and interactions

### **Authentication (`/signin`, `/signup`)**
- Email/password authentication with validation
- Quick login buttons for demo and test accounts
- Form validation and error handling
- Seamless redirect to feed after successful auth

### **Authentication Flow**
- Unauthenticated users see auth modal when trying to interact
- Authenticated users have full access to all features
- Like functionality increments count for authenticated users
- Comment/Share interactions are handled silently

## 🏗️ Project Structure

```
src/
├── components/              # Reusable UI components
│   ├── Header.tsx         # Navigation with logo and auth status
│   ├── PostEditor.tsx     # Post creation with rich editor
│   ├── PostCard.tsx       # Individual post display component
│   └── AuthModal.tsx      # Unified authentication component
├── context/                # React context providers
│   └── AuthContext.tsx    # Authentication state management
├── pages/                  # Application page components
│   ├── Feed.tsx           # Main feed page with post editor
│   ├── SignIn.tsx         # Sign-in page using AuthModal
│   └── SignUp.tsx         # Sign-up page using AuthModal
├── types/                  # TypeScript type definitions
│   └── index.ts           # Application-wide type interfaces
├── App.tsx                # Main application component with routing
├── main.tsx               # Application entry point
└── index.css              # Global styles and TailwindCSS utilities
```

## 🔐 Test Accounts

- **Demo**: `demo@example.com` / `password123`
- **Test**: `test@user.com` / `testpass`

## 🚀 Quick Start

### **Prerequisites**
- Node.js (v16+)
- npm or yarn

### **Installation**
```bash
git clone <repository-url>
cd foo-rum-social-feed
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 Key Implementation Details

- **Unified Auth Component**: Same component for modal and dedicated pages
- **Smart Interaction Handling**: Auth checks before any user action
- **Real-time Updates**: Like counts update immediately
- **Silent Features**: Unimplemented functionality handled gracefully
- **Responsive Design**: Works perfectly on all devices

## 🚀 Deployment

### **Build**
```bash
npm run build
```

### **Deploy Options**
- **Vercel**: `npm i -g vercel && vercel`
- **Netlify**: Drag & drop `dist/` folder
- **GitHub Pages**: Enable in repository settings
- **Any Static Hosting**: Upload `dist/` folder

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

---

**Built with ❤️ using React, TypeScript, and TailwindCSS**
