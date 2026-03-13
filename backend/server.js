const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

// Routes
const landingRoutes = require('./routes/landing');
const roomRoutes = require('./routes/rooms');
const bookingRoutes = require('./routes/bookings');

// Load env vars
dotenv.config({ path: './backend/.env' });

const app = express();

// Security Middleware
app.use(helmet()); // Set security HTTP headers

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: { success: false, message: 'Too many requests from this IP, please try again after 15 minutes' }
});
app.use('/api/', limiter); // Apply to all API routes

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from root or dynamic path instead of hardcoded 'backend'
const path = require('path');
app.use(express.static(path.join(__dirname, '../'))); 

if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Routes
app.use('/api/v1', landingRoutes);
app.use('/api/v1/rooms', roomRoutes);
app.use('/api/v1/bookings', bookingRoutes);

// Basic Route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to Mantion Backend API' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
