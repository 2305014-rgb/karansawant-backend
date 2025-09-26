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
