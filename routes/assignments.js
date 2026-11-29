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

// Displaying the add assignment form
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

// Display the edit assignment form
router.get('/edit/:id', async (req, res) => {
    try {
        const assignment = await Assignment.findById(req.params.id);

        if (!assignment) {
            return res.status(404).send('Assignment not found.');
        }

        res.render('edit-assignment', {
            title: 'Edit Assignment',
            assignment: assignment
        });
    } catch (error) {
        console.error('Error retrieving assignment:', error);
        res.status(500).send('Unable to retrieve assignment.');
    }
});

// Update an assignment
router.post('/edit/:id', async (req, res) => {
    try {
        await Assignment.findByIdAndUpdate(req.params.id, {
            name: req.body.name,
            course: req.body.course,
            dueDate: req.body.dueDate,
            priority: req.body.priority,
            status: req.body.status,
            description: req.body.description
        });

        res.redirect('/assignments');
    } catch (error) {
        console.error('Error updating assignment:', error);
        res.status(500).send('Unable to update assignment.');
    }
});

// Delete an assignment
router.post('/delete/:id', async (req, res) => {
    try {
        await Assignment.findByIdAndDelete(req.params.id);

        res.redirect('/assignments');
    } catch (error) {
        console.error('Error deleting assignment:', error);
        res.status(500).send('Unable to delete assignment.');
    }
});

module.exports = router;