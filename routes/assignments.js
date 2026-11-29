const express = require('express');
const router = express.Router();

const Assignment = require('../models/assignment');

// Display all assignments
router.get('/', async (req, res) => {
    try {
        const assignments = await Assignment.find().sort({ dueDate: 1 });

        res.render('assignments', {
            title: 'My Assignments',
            assignments: assignments
        });
    } catch (error) {
        console.error('Error retrieving assignments:', error);
        res.status(500).send('Unable to retrieve assignments.');
    }
});

// Display the add assignment form
router.get('/add', (req, res) => {
    res.render('add-assignment', {
        title: 'Add Assignment'
    });
});

// Create a new assignment
router.post('/add', async (req, res) => {
    try {
        const newAssignment = new Assignment({
            name: req.body.name,
            course: req.body.course,
            dueDate: req.body.dueDate,
            priority: req.body.priority,
            status: req.body.status,
            description: req.body.description
        });

        await newAssignment.save();

        res.redirect('/assignments');
    } catch (error) {
        console.error('Error creating assignment:', error);
        res.status(500).send('Unable to create assignment.');
    }
});

module.exports = router;