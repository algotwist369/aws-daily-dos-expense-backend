#!/bin/bash

# DOS API Deployment Script
echo "🚀 Starting DOS API deployment..."

# Check if PM2 is installed
if ! command -v pm2 &> /dev/null; then
    echo "📦 Installing PM2..."
    npm install -g pm2
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Create logs directory if it doesn't exist
mkdir -p logs

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  Warning: .env file not found!"
    echo "Please create a .env file with the following variables:"
    echo "PORT=5000"
    echo "MONGODB_URI=your_mongodb_connection_string"
    echo "JWT_SECRET=your_jwt_secret_key"
    echo "NODE_ENV=production"
    exit 1
fi

# Stop existing PM2 process if running
echo "🛑 Stopping existing processes..."
pm2 stop dos-api 2>/dev/null || true
pm2 delete dos-api 2>/dev/null || true

# Start the application with PM2
echo "▶️  Starting application with PM2..."
pm2 start ecosystem.config.js --env production

# Save PM2 configuration
echo "💾 Saving PM2 configuration..."
pm2 save

# Setup PM2 startup script
echo "🔧 Setting up PM2 startup script..."
pm2 startup

echo "✅ Deployment completed!"
echo ""
echo "📊 PM2 Status:"
pm2 status

echo ""
echo "📝 Logs:"
echo "pm2 logs dos-api --lines 50"

echo ""
echo "🧪 Test the API:"
echo "curl http://localhost:5000/api/health"
echo "curl http://api.ciphra.in/api/health"
