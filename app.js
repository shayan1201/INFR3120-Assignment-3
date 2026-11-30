const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const session = require('express-session');

// Load environment variables BEFORE loading Passport
dotenv.config();

const passport = require('./config/passport');

const app = express();

// Set EJS as the template engine
app.set('view engine', 'ejs');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// Make logged-in user available to every EJS page
app.use((req, res, next) => {
    res.locals.user = req.user;
    next();
});

// Routes
const indexRouter = require('./routes/index');
const assignmentRouter = require('./routes/assignments');
const authRouter = require('./routes/auth');

app.use('/', indexRouter);
app.use('/assignments', assignmentRouter);
app.use('/auth', authRouter);

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log('Connected to MongoDB');

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('MongoDB connection failed:', error);
    });