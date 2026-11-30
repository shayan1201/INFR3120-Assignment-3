const express = require('express');
const passport = require('passport');

const router = express.Router();

// Login with Google
router.get('/google',
    passport.authenticate('google', {
        scope: ['profile', 'email']
    })
);

// Google callback
router.get('/google/callback',
    passport.authenticate('google', {
        failureRedirect: '/'
    }),
    (req, res) => {
        res.redirect('/');
    }
);

// Login with GitHub
router.get('/github',
    passport.authenticate('github', {
        scope: ['user:email']
    })
);

// GitHub callback
router.get('/github/callback',
    passport.authenticate('github', {
        failureRedirect: '/'
    }),
    (req, res) => {
        res.redirect('/');
    }
);

// Logout
router.get('/logout', (req, res) => {
    req.logout(() => {
        res.redirect('/');
    });
});

module.exports = router;