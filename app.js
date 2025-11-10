const express = require('express');
const cors = require('cors');
const countryRoutes = require('./routes/countries');
const analyticsRoutes = require('./routes/analytics');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/countries', countryRoutes);
app.use('/api/analytics', analyticsRoutes);

// Home route
app.get('/', (req, res) => {
  res.json({
    message: 'Countries API',
    endpoints: {
      countries: '/api/countries',
      analytics: '/api/analytics'
    }
  });
});

module.exports = app;