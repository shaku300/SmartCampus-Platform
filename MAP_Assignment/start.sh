#!/bin/bash

echo "🚀 Starting SmartCampus Platform"
echo "================================"

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Start services
echo "📦 Starting all services with Docker Compose..."
docker-compose up -d

echo ""
echo "⏳ Waiting for services to start..."
sleep 10

echo ""
echo "🏥 Running health check..."
./health-check.sh

echo ""
echo "✅ SmartCampus is ready!"
echo ""
echo "🌐 Access the platform at: http://localhost:3000"
echo "👤 Demo login: admin / password"
echo ""
echo "📋 To view logs: docker-compose logs -f"
echo "🛑 To stop: docker-compose down"