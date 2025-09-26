// server/routes/contact.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// GET method to retrieve all contact form submissions
router.get('/', (req, res) => {
    const sql = "SELECT id, name, email, subject, message, created_at FROM contacts ORDER BY created_at DESC";
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.json({
            success: true,
            count: results.length,
            data: results
        });
    });
});

// GET method to retrieve a specific contact by ID
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const sql = "SELECT id, name, email, subject, message, created_at FROM contacts WHERE id = ?";
    db.query(sql, [id], (err, results) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: 'Contact not found' });
        }
        res.json({
            success: true,
            data: results[0]
        });
    });
});

// POST method to submit a new contact form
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
