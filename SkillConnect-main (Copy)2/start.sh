#!/bin/bash
# ============================================
# SkillConnect - Quick Start Commands
# ============================================

echo "🚀 SkillConnect Development Setup"
echo "===================================="
echo ""

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "❌ ERROR: .env.local not found!"
    echo "📝 Please follow these steps:"
    echo "   1. Edit .env.local"
    echo "   2. Add your Firebase credentials"
    echo "   3. Then run this script again"
    echo ""
    exit 1
fi

# Check if MongoDB is running
if ! pgrep -x mongod > /dev/null; then
    echo "⚠️  MongoDB is not running"
    echo "Starting MongoDB..."
    sudo systemctl start mongod
    sleep 2
    if pgrep -x mongod > /dev/null; then
        echo "✅ MongoDB started"
    else
        echo "❌ Failed to start MongoDB"
        echo "   Try manually: sudo systemctl start mongod"
        exit 1
    fi
else
    echo "✅ MongoDB is running"
fi

echo ""
echo "📦 Installing dependencies..."
echo ""

# Install frontend dependencies
echo "Installing frontend packages..."
npm install

# Install backend dependencies
echo "Installing backend packages..."
cd server
npm install
cd ..

echo ""
echo "✅ Dependencies installed!"
echo ""
echo "🎯 Ready to start!"
echo ""
echo "Open 2 terminals and run:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd server && node src/index.js"
echo ""
echo "Terminal 2 (Frontend):"
echo "  npm run dev"
echo ""
echo "Then open: http://localhost:5173"
echo ""
