const express = require('express');

const router = express.Router();

const Assignment = require('../models/assignment');

// Only authenticated users can perform Create, Update, and Delete operations
function requireAuth(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }

    res.status(403).send('You must be logged in to perform this action.');
}

// Display all assignments
// This route stays public so anyone can view the assignments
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
// Authentication required
router.get('/add', requireAuth, (req, res) => {
    res.render('add-assignment', {
        title: 'Add Assignment'
    });
});

// Create a new assignment
// Authentication required
router.post('/add', requireAuth, async (req, res) => {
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
// Authentication required
router.get('/edit/:id', requireAuth, async (req, res) => {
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
// Authentication required
router.post('/edit/:id', requireAuth, async (req, res) => {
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
// Authentication required
router.post('/delete/:id', requireAuth, async (req, res) => {
    try {
        await Assignment.findByIdAndDelete(req.params.id);

        res.redirect('/assignments');
    } catch (error) {
        console.error('Error deleting assignment:', error);
        res.status(500).send('Unable to delete assignment.');
    }
});

module.exports = router;