#!/bin/bash
echo "╔══════════════════════════════════════╗"
echo "║      ShopElite E-Commerce Setup      ║"
echo "╚══════════════════════════════════════╝"

# Check Node.js
if ! command -v node &> /dev/null; then
  echo "❌ Node.js not found. Install from https://nodejs.org (v18+)"
  exit 1
fi
echo "✓ Node.js $(node -v) found"

# Check MongoDB
if ! command -v mongod &> /dev/null && ! pgrep -x mongod > /dev/null; then
  echo "⚠  MongoDB not detected. Make sure MongoDB is running on port 27017"
  echo "   Install: https://www.mongodb.com/try/download/community"
fi

cd "$(dirname "$0")/backend"

# Install deps if needed
if [ ! -d "node_modules" ]; then
  echo "📦 Installing dependencies..."
  npm install
fi

# Seed if first run
if [ "$1" == "--seed" ] || [ "$1" == "-s" ]; then
  echo "🌱 Seeding database..."
  node seed.js
fi

echo ""
echo "🚀 Starting API server on http://localhost:5000"
echo "   Admin: admin@store.com / admin123"
echo "   User:  jane@example.com / password123"
echo ""
echo "Open frontend/public/index.html in your browser"
echo "Press Ctrl+C to stop"
echo ""
node server.js
