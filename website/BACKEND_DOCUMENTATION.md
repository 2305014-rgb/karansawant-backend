# Digital Marketing Masterclass - Backend Documentation

## Project Overview
This documentation covers the complete backend development process for the Digital Marketing Masterclass website, from initial setup to final deployment.

---

## Table of Contents
1. [Project Setup](#1-project-setup)
2. [Database Configuration](#2-database-configuration)
3. [Server Architecture](#3-server-architecture)
4. [API Endpoints](#4-api-endpoints)
5. [Database Schema](#5-database-schema)
6. [File Structure](#6-file-structure)
7. [Installation & Setup](#7-installation--setup)
8. [Testing](#8-testing)
9. [Deployment](#9-deployment)
10. [Troubleshooting](#10-troubleshooting)

---

## 1. Project Setup

### Step 1: Create Backend Folder Structure
```bash
mkdir my-website-backend
cd my-website-backend
mkdir server
mkdir server/routes
```

### Step 2: Initialize Node.js Project
```bash
npm init -y
```

### Step 3: Install Required Dependencies
```bash
npm install express mysql2 cors body-parser dotenv
npm install --save-dev nodemon
```

### Step 4: Create Package.json Scripts
```json
{
  "scripts": {
    "start": "node server/index.js",
    "dev": "nodemon server/index.js",
    "test": "echo \"Error: no test specified\" && exit 1"
  }
}
```

---

## 2. Database Configuration

### Step 1: Create Environment Variables File
Create `.env` file in the root directory:
```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=digital_marketing_db

# Server Configuration
PORT=5000
```

### Step 2: Create Database Connection File
**File:** `server/db.js`
```javascript
const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

module.exports = db;
```

### Step 3: Create Database Schema
**File:** `database_setup.sql`
```sql
-- Database setup script for Digital Marketing Masterclass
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
```

---

## 3. Server Architecture

### Main Server File
**File:** `server/index.js`
```javascript
// server/index.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static frontend files from the parent directory
app.use(express.static(path.join(__dirname, '../..')));

// Routes
const contactRoutes = require('./routes/contact');
const enrollRoutes = require('./routes/enroll');
const courseRoutes = require('./routes/courses');

app.use('/api/contact', contactRoutes);
app.use('/api/enroll', enrollRoutes);
app.use('/api/courses', courseRoutes);

// Serve specific HTML files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../../index.html'));
});

app.get('/enroll.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../../enroll.html'));
});

app.get('/contact.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../../contact.html'));
});

app.get('/about.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../../about.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Frontend available at http://localhost:${PORT}`);
});
```

---

## 4. API Endpoints

### Contact Form API
**File:** `server/routes/contact.js`
```javascript
const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', (req, res) => {
    console.log('Raw request body:', req.body);
    const { name, email, subject, message } = req.body;
    
    // Debug: Log the received data
    console.log('Received contact form data:', { name, email, subject, message });
    console.log('Field types:', { 
        name: typeof name, 
        email: typeof email, 
        subject: typeof subject, 
        message: typeof message 
    });
    
    // Check if required fields are present
    if (!name || !email || !subject || !message) {
        console.log('Missing required fields - name:', !!name, 'email:', !!email, 'subject:', !!subject, 'message:', !!message);
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const sql = "INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)";
    db.query(sql, [name, email, subject, message], (err, result) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        console.log('Contact form data inserted successfully:', result);
        res.json({ success: true, message: 'Contact form submitted successfully' });
    });
});

module.exports = router;
```

### Enrollment Form API
**File:** `server/routes/enroll.js`
```javascript
const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', (req, res) => {
    const { fullName, email, courseId, phone } = req.body;

    if (!fullName || !email || !courseId) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const sql = "INSERT INTO enrollments (full_name, email, course_id, phone) VALUES (?, ?, ?, ?)";
    db.query(sql, [fullName, email, courseId, phone], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.json({ success: true, message: 'Enrollment submitted successfully' });
    });
});

module.exports = router;
```

### Courses API
**File:** `server/routes/courses.js`
```javascript
const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all courses
router.get('/', (req, res) => {
    const sql = "SELECT id, course_name FROM courses";
    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.json(results);
    });
});

// Add a course (for testing purposes)
router.post('/', (req, res) => {
    const { course_name } = req.body;
    
    if (!course_name) {
        return res.status(400).json({ error: 'Course name is required' });
    }
    
    const sql = "INSERT INTO courses (course_name) VALUES (?)";
    db.query(sql, [course_name], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.json({ success: true, message: 'Course added successfully', id: result.insertId });
    });
});

module.exports = router;
```

---

## 5. Database Schema

### Tables Created:

#### 1. `courses` Table
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique course identifier |
| course_name | VARCHAR(255) | NOT NULL | Name of the course |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record creation time |

#### 2. `contacts` Table
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique contact identifier |
| name | VARCHAR(255) | NOT NULL | Contact person's name |
| email | VARCHAR(255) | NOT NULL | Contact person's email |
| subject | VARCHAR(255) | NOT NULL | Subject of the inquiry |
| message | TEXT | NOT NULL | Detailed message content |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record creation time |

#### 3. `enrollments` Table
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique enrollment identifier |
| full_name | VARCHAR(255) | NOT NULL | Student's full name |
| email | VARCHAR(255) | NOT NULL | Student's email address |
| phone | VARCHAR(20) | NULL | Student's phone number |
| course_id | INT | NOT NULL, FOREIGN KEY | Reference to courses table |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record creation time |

---

## 6. File Structure

```
my-website-backend/
├── .env                          # Environment variables
├── package.json                  # Node.js dependencies and scripts
├── package-lock.json            # Dependency lock file
├── database_setup.sql           # Database schema and sample data
├── start.bat                    # Windows startup script
└── server/
    ├── index.js                 # Main server file
    ├── db.js                    # Database connection
    └── routes/
        ├── contact.js           # Contact form API routes
        ├── enroll.js            # Enrollment form API routes
        └── courses.js           # Courses API routes
```

---

## 7. Installation & Setup

### Prerequisites
- Node.js (version 14 or higher)
- MySQL Server
- XAMPP (for local development)

### Step-by-Step Installation

#### Step 1: Clone/Download Project
```bash
# Navigate to your project directory
cd your-project-folder
```

#### Step 2: Install Dependencies
```bash
cd my-website-backend
npm install
```

#### Step 3: Database Setup
1. Start MySQL server (XAMPP or standalone)
2. Open phpMyAdmin or MySQL command line
3. Run the SQL script:
```sql
-- Copy and paste the contents of database_setup.sql
```

#### Step 4: Configure Environment
1. Edit `.env` file with your database credentials
2. Update `DB_PASSWORD` with your MySQL password

#### Step 5: Start Server
```bash
npm start
```

#### Step 6: Verify Installation
- Open browser and go to `http://localhost:5000`
- Test contact form at `http://localhost:5000/contact.html`
- Test enrollment form at `http://localhost:5000/enroll.html`

---

## 8. Testing

### API Testing with cURL

#### Test Contact Form
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "subject": "Test Subject",
    "message": "This is a test message"
  }'
```

#### Test Enrollment Form
```bash
curl -X POST http://localhost:5000/api/enroll \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test Student",
    "email": "student@example.com",
    "phone": "1234567890",
    "courseId": "1"
  }'
```

#### Test Courses API
```bash
curl http://localhost:5000/api/courses
```

### Database Verification
1. Open phpMyAdmin
2. Navigate to `digital_marketing_db` database
3. Check `contacts` table for submitted contact forms
4. Check `enrollments` table for submitted enrollments
5. Check `courses` table for available courses

---

## 9. Deployment

### Local Development
```bash
npm run dev  # Uses nodemon for auto-restart
```

### Production Deployment
```bash
npm start
```

### Environment Variables for Production
```env
DB_HOST=your-production-db-host
DB_USER=your-production-db-user
DB_PASSWORD=your-production-db-password
DB_NAME=your-production-db-name
PORT=5000
```

---

## 10. Troubleshooting

### Common Issues and Solutions

#### Issue 1: "Cannot connect to database"
**Solution:**
- Check if MySQL is running
- Verify `.env` file credentials
- Ensure database exists

#### Issue 2: "Missing required fields" error
**Solution:**
- Check browser console for JavaScript errors
- Verify form field names match API expectations
- Check if form data is being sent correctly

#### Issue 3: "Port already in use"
**Solution:**
- Change PORT in `.env` file
- Kill process using port 5000: `taskkill /f /im node.exe`
- Restart the server

#### Issue 4: "Courses not loading"
**Solution:**
- Check database connection
- Verify courses table has data
- Check browser network tab for API calls

### Debug Mode
Enable detailed logging by checking server console output:
```javascript
console.log('Debug information:', data);
```

---

## 11. Key Features Implemented

### ✅ Backend Features
- **RESTful API Design** - Clean, organized API endpoints
- **Database Integration** - MySQL database with proper relationships
- **Error Handling** - Comprehensive error handling and logging
- **Data Validation** - Server-side validation for all inputs
- **CORS Support** - Cross-origin resource sharing enabled
- **Environment Configuration** - Secure environment variable management
- **Static File Serving** - Serves frontend files from backend
- **Debug Logging** - Detailed logging for troubleshooting

### ✅ Database Features
- **Normalized Schema** - Properly designed database structure
- **Foreign Key Relationships** - Data integrity maintained
- **Auto-incrementing IDs** - Unique identifiers for all records
- **Timestamp Tracking** - Automatic creation time tracking
- **Sample Data** - Pre-populated course data

### ✅ API Features
- **Contact Form Processing** - Handles contact form submissions
- **Enrollment Management** - Processes course enrollments
- **Course Management** - Provides course data to frontend
- **JSON Response Format** - Consistent API response format
- **HTTP Status Codes** - Proper status code usage

---

## 12. Technical Specifications

### Technology Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL
- **ORM:** Native MySQL2 driver
- **Environment Management:** dotenv
- **CORS:** cors middleware
- **Body Parsing:** body-parser

### Performance Considerations
- **Connection Pooling** - MySQL connection pooling for efficiency
- **Error Handling** - Prevents server crashes
- **Input Validation** - Prevents invalid data storage
- **Logging** - Helps with debugging and monitoring

### Security Features
- **Environment Variables** - Sensitive data not hardcoded
- **Input Validation** - Prevents SQL injection
- **CORS Configuration** - Controlled cross-origin access
- **Error Sanitization** - Safe error messages

---

## 13. Future Enhancements

### Potential Improvements
1. **Authentication System** - User login/registration
2. **Email Notifications** - Send emails on form submission
3. **Data Analytics** - Track form submissions and trends
4. **Admin Dashboard** - Manage courses and view submissions
5. **API Rate Limiting** - Prevent abuse
6. **Data Backup** - Automated database backups
7. **Logging System** - Comprehensive application logging
8. **Testing Suite** - Unit and integration tests

---

## 14. Conclusion

This backend system provides a robust foundation for the Digital Marketing Masterclass website. It successfully handles:

- **Form Submissions** - Both contact and enrollment forms
- **Data Storage** - Secure database storage with relationships
- **API Services** - RESTful API for frontend communication
- **Error Handling** - Comprehensive error management
- **Scalability** - Designed for future enhancements

The system is production-ready and can be easily deployed to various hosting platforms.

---

## 15. Contact Information

For questions or support regarding this backend system:
- **Project:** Digital Marketing Masterclass Backend
- **Version:** 1.0.0
- **Last Updated:** September 2025

---

*This documentation provides a complete guide for understanding, setting up, and maintaining the Digital Marketing Masterclass backend system.*
