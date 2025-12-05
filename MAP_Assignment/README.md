# SmartCampus Platform

A microservices-based platform for campus management with distributed services handling authentication, student management, courses, payments, and notifications.

## Architecture Overview

The platform consists of 5 microservices:

- **Auth Service** (Python/FastAPI) - Port 8001 - Authentication and authorization
- **Student Service** (Java/Spring Boot) - Port 8002 - Student management
- **Course Service** (Node.js/Express) - Port 8003 - Course catalog and enrollment
- **Payment Service** (Go) - Port 8004 - Payment processing
- **Notification Service** (Python/FastAPI) - Port 8005 - Email/SMS notifications

## Service Communication

Services communicate via REST APIs through an internal Docker network. Each service exposes health endpoints and follows RESTful conventions.

## Quick Start

```bash
# Easy startup (recommended)
./start.sh

# Or manually with Docker Compose
docker-compose up -d

# Check service health
./health-check.sh

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## Service URLs

- **Web Interface**: http://localhost:3000 (React Frontend)
- Auth Service: http://localhost:8001
- Student Service: http://localhost:8002
- Course Service: http://localhost:8003
- Payment Service: http://localhost:8004
- Notification Service: http://localhost:8005

## Web Interface

The React-based web interface provides:
- User authentication (demo: admin/password)
- Dashboard with service health monitoring
- Student management (create/search students)
- Course catalog and enrollment
- Payment processing
- Notification center with templates