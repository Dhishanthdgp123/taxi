const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const env = require('./src/config/env');
const { errorHandler } = require('./src/middlewares/error.middleware');

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Routes (Placeholders for now)
app.get('/', (req, res) => {
    res.send('Taxi Booking API is running...');
});

app.use('/api/auth', require('./src/routes/auth.routes'));
// app.use('/api/passenger', require('./src/routes/passenger.routes'));
// app.use('/api/driver', require('./src/routes/driver.routes'));
app.use('/api/ride', require('./src/routes/ride.routes'));

// Error Handler
// app.use(errorHandler);

module.exports = app;
