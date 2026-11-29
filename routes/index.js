const express = require('express');
const router = express.Router();

// Display the homepage
router.get('/', (req, res) => {
    res.render('index', {
        title: 'Assignment Tracker'
    });
});

module.exports = router;