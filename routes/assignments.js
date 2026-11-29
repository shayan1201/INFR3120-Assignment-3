const express = require('express');
const router = express.Router();

// Display all assignments
router.get('/', (req, res) => {
    res.render('assignments', {
        title: 'My Assignments'
    });
});

module.exports = router;