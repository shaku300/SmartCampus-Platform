-- Initialize SmartCampus Database
-- This script creates the necessary schemas for all services

-- Create schemas for different services (optional, using single database)
CREATE SCHEMA IF NOT EXISTS auth;
CREATE SCHEMA IF NOT EXISTS student;
CREATE SCHEMA IF NOT EXISTS course;
CREATE SCHEMA IF NOT EXISTS payment;

-- Grant permissions
GRANT ALL PRIVILEGES ON SCHEMA auth TO "user";
GRANT ALL PRIVILEGES ON SCHEMA student TO "user";
GRANT ALL PRIVILEGES ON SCHEMA course TO "user";
GRANT ALL PRIVILEGES ON SCHEMA payment TO "user";

-- Create basic tables (minimal setup)
CREATE TABLE IF NOT EXISTS auth.users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS student.students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS course.courses (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    credits INTEGER NOT NULL,
    instructor VARCHAR(100),
    capacity INTEGER DEFAULT 30,
    enrolled INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS payment.payments (
    id SERIAL PRIMARY KEY,
    amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    status VARCHAR(20) DEFAULT 'pending',
    student_id INTEGER,
    course_id INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO auth.users (username, password_hash) VALUES 
('admin', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj3QJK9.K33m') -- password: password
ON CONFLICT (username) DO NOTHING;

INSERT INTO student.students (name, email) VALUES 
('John Doe', 'john.doe@university.edu'),
('Jane Smith', 'jane.smith@university.edu')
ON CONFLICT (email) DO NOTHING;

INSERT INTO course.courses (name, credits, instructor, capacity, enrolled) VALUES 
('Computer Science 101', 3, 'Dr. Smith', 30, 25),
('Mathematics 201', 4, 'Prof. Johnson', 25, 20)
ON CONFLICT DO NOTHING;