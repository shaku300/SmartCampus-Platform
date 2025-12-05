#!/bin/bash

# SmartCampus Health Check Script
echo "🏥 SmartCampus Health Check"
echo "=========================="

services=(
    "auth-service:8001"
    "student-service:8002" 
    "course-service:8003"
    "payment-service:8004"
    "notification-service:8005"
    "frontend:3000"
)

for service in "${services[@]}"; do
    name=$(echo $service | cut -d: -f1)
    port=$(echo $service | cut -d: -f2)
    
    echo -n "Checking $name on port $port... "
    
    if [ "$name" = "frontend" ]; then
        # Check if frontend is responding
        if curl -s -f "http://localhost:$port" > /dev/null; then
            echo "✅ Healthy"
        else
            echo "❌ Unhealthy"
        fi
    else
        # Check health endpoint for services
        if curl -s -f "http://localhost:$port/health" > /dev/null; then
            echo "✅ Healthy"
        else
            echo "❌ Unhealthy"
        fi
    fi
done

echo ""
echo "🌐 Frontend: http://localhost:3000"
echo "📊 Dashboard: http://localhost:3000/dashboard"