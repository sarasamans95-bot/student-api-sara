// routes/students.js
const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();
const filePath = path.join(__dirname, '..', 'data', 'students.json');

// GET all students
router.get('/', async (req, res) => {
  try {
    const data = await fs.readFile(filePath, 'utf-8');
    const students = JSON.parse(data);
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: 'Error reading students data' });
  }
});

// POST add new student
router.post('/', async (req, res) => {
  try {
    const { name, age, course, year, status } = req.body;

    // Validation
    if (!name || !course || !year) {
      return res.status(400).json({ error: 'name, course and year are required' });
    }
    if (!age || isNaN(age) || age <= 0) {
      return res.status(400).json({ error: 'age must be a number greater than 0' });
    }

    const newStudent = {
      id: uuidv4(),
      name,
      age,
      course,
      year,
      status: status || 'active'
    };

    const data = await fs.readFile(filePath, 'utf-8');
    const students = JSON.parse(data);
    students.push(newStudent);

    await fs.writeFile(filePath, JSON.stringify(students, null, 2));

    res.status(201).json(newStudent);
  } catch (err) {
    res.status(500).json({ error: 'Error adding student' });
  }
});

module.exports = router;
