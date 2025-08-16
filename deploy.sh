#!/bin/bash

echo "🚀 Building Foo-rum Social Feed App for production..."

# Build the application
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo "📁 Production files are in the 'dist' directory"
    echo ""
    echo "🌐 To deploy:"
    echo "1. Upload the contents of 'dist' folder to your hosting provider"
    echo "2. Or use: npm run preview (for local preview)"
    echo ""
    echo "📱 Live preview available at: http://localhost:3000"
    echo "🔗 Production build ready in: ./dist"
else
    echo "❌ Build failed!"
    exit 1
fi
