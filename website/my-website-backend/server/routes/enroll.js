// server/routes/enroll.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// GET method to retrieve all enrollment submissions
router.get('/', (req, res) => {
    const sql = `
        SELECT 
            e.id, 
            e.full_name, 
            e.email, 
            e.phone, 
            e.course_id,
            c.course_name,
            e.created_at 
        FROM enrollments e 
        LEFT JOIN courses c ON e.course_id = c.id 
        ORDER BY e.created_at DESC
    `;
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

// GET method to retrieve a specific enrollment by ID
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const sql = `
        SELECT 
            e.id, 
            e.full_name, 
            e.email, 
            e.phone, 
            e.course_id,
            c.course_name,
            e.created_at 
        FROM enrollments e 
        LEFT JOIN courses c ON e.course_id = c.id 
        WHERE e.id = ?
    `;
    db.query(sql, [id], (err, results) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: 'Enrollment not found' });
        }
        res.json({
            success: true,
            data: results[0]
        });
    });
});

// POST method to submit a new enrollment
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
