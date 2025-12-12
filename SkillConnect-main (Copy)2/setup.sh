#!/bin/bash

# SkillConnect Setup Script
# This script helps you set up the project quickly

echo "🚀 SkillConnect Setup Script"
echo "=============================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v18+ first."
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo ""

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Frontend dependency installation failed"
    exit 1
fi

echo "✅ Frontend dependencies installed"
echo ""

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd server
npm install

if [ $? -ne 0 ]; then
    echo "❌ Backend dependency installation failed"
    exit 1
fi

cd ..
echo "✅ Backend dependencies installed"
echo ""

# Check for environment files
echo "🔍 Checking environment files..."

if [ ! -f ".env.local" ]; then
    echo "⚠️  .env.local not found. Creating from example..."
    cp .env.example .env.local
    echo "📝 Please edit .env.local and add your Firebase credentials"
    ENV_NEEDS_CONFIG=true
fi

if [ ! -f "server/.env" ]; then
    echo "⚠️  server/.env not found. Creating from example..."
    cp server/.env.example server/.env
    echo "📝 server/.env created with default values"
fi

echo ""
echo "✅ Setup complete!"
echo ""

if [ "$ENV_NEEDS_CONFIG" = true ]; then
    echo "⚠️  IMPORTANT: Before running the app, you need to:"
    echo "   1. Go to https://console.firebase.google.com/"
    echo "   2. Create a Firebase project"
    echo "   3. Enable Email/Password and Google authentication"
    echo "   4. Enable Firestore Database"
    echo "   5. Copy your Firebase config to .env.local"
    echo ""
fi

echo "🎉 You're ready to start!"
echo ""
echo "To run the application:"
echo "  Terminal 1: cd server && npm run dev    (Backend)"
echo "  Terminal 2: npm run dev                 (Frontend)"
echo ""
echo "Then open http://localhost:5173 in your browser"
echo ""
