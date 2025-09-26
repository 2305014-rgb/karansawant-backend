-- Database setup script for Digital Marketing Masterclass
-- Run this script in your MySQL database

CREATE DATABASE IF NOT EXISTS digital_marketing_db;
USE digital_marketing_db;

-- Create courses table
CREATE TABLE IF NOT EXISTS courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create contacts table
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create enrollments table
CREATE TABLE IF NOT EXISTS enrollments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    course_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id)
);

-- Insert sample courses
INSERT INTO courses (course_name) VALUES 
('Digital Marketing Fundamentals'),
('Social Media Marketing'),
('SEO & Content Marketing'),
('Paid Advertising'),
('Email Marketing'),
('Analytics & Data Analysis'),
('Complete Masterclass Package');

-- Show tables
SHOW TABLES;


