# Digital Marketing Masterclass - Setup Instructions

## Prerequisites
1. **Node.js** (version 14 or higher) - Download from [nodejs.org](https://nodejs.org/)
2. **MySQL** - Download from [mysql.com](https://www.mysql.com/downloads/)
3. **Git** (optional) - Download from [git-scm.com](https://git-scm.com/)

## Database Setup

### Step 1: Install and Start MySQL
1. Install MySQL on your system
2. Start MySQL service
3. Open MySQL command line or MySQL Workbench

### Step 2: Create Database and Tables
1. Run the SQL script: `my-website-backend/database_setup.sql`
2. This will create:
   - Database: `digital_marketing_db`
   - Tables: `courses`, `contacts`, `enrollments`
   - Sample course data

### Step 3: Configure Database Connection
1. Open `my-website-backend/.env` file
2. Update the database credentials:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_actual_password
   DB_NAME=digital_marketing_db
   PORT=5000
   ```

## Backend Setup

### Step 1: Install Dependencies
```bash
cd my-website-backend
npm install
```

### Step 2: Start the Server
```bash
npm start
```
Or use the batch file:
```bash
start.bat
```

The server will run on `http://localhost:5000`

## Frontend Setup

The frontend files are in the root directory and will be served automatically by the backend server.

### Access the Website
1. Open your browser
2. Go to `http://localhost:5000`
3. The website should load with all functionality

## Features

### ✅ Fixed Issues:
1. **Database Connection** - Properly configured with .env file
2. **Form Submissions** - Contact and enrollment forms now work
3. **Course Selection** - Dynamic loading from database
4. **CORS Issues** - Properly configured for frontend-backend communication
5. **Error Handling** - Better error messages and validation
6. **Static File Serving** - Frontend files served by backend

### 🎯 Available Endpoints:
- `GET /` - Homepage
- `GET /enroll.html` - Enrollment page
- `GET /contact.html` - Contact page
- `POST /api/contact` - Submit contact form
- `POST /api/enroll` - Submit enrollment form
- `GET /api/courses` - Get all courses

## Testing

### Test Contact Form:
1. Go to `http://localhost:5000/contact.html`
2. Fill out the form
3. Submit - should show success message

### Test Enrollment Form:
1. Go to `http://localhost:5000/enroll.html`
2. Fill out the form
3. Select a course from dropdown
4. Submit - should show success message

## Troubleshooting

### Common Issues:

1. **"Cannot connect to database"**
   - Check MySQL is running
   - Verify .env file credentials
   - Ensure database exists

2. **"Network error" on form submission**
   - Check if backend server is running
   - Verify port 5000 is not blocked
   - Check browser console for errors

3. **"Courses not loading"**
   - Check database connection
   - Verify courses table has data
   - Check browser network tab for API calls

4. **"Port already in use"**
   - Change PORT in .env file
   - Kill process using port 5000
   - Restart the server

## File Structure
```
website/
├── index.html              # Homepage
├── enroll.html             # Enrollment page
├── contact.html            # Contact page
├── about.html              # About page
├── script.js               # Frontend JavaScript
├── style.css               # Frontend CSS
└── my-website-backend/
    ├── server/
    │   ├── index.js        # Main server file
    │   ├── db.js           # Database connection
    │   └── routes/         # API routes
    ├── .env                # Environment variables
    ├── package.json        # Dependencies
    └── database_setup.sql  # Database setup script
```

## Support

If you encounter any issues:
1. Check the console logs in your browser (F12)
2. Check the server console for error messages
3. Verify all prerequisites are installed
4. Ensure database is properly configured

## Next Steps

1. Customize the course data in your database
2. Add more features like user authentication
3. Deploy to a hosting service
4. Add email notifications for form submissions


