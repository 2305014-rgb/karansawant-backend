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
