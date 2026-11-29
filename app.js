const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Set EJS as the template engine for the application
app.set('view engine', 'ejs');

// Middleware for processing form data, JSON, and public files
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

// Load the application's route files
const indexRouter = require('./routes/index');
const assignmentRouter = require('./routes/assignments');

app.use('/', indexRouter);
app.use('/assignments', assignmentRouter);

// Connect to MongoDB Atlas using the protected environment variable
mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log('Connected to MongoDB');

        // Use the cloud-provided PORT or 3000 when running locally
        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('MongoDB connection failed:', error);
    });