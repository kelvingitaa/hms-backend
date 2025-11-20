// Entry point for HMS backend

const express = require('express');
const connectDB = require('./config/db');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Test route
app.get('/', (req, res) => {
  res.send('HMS Backend is running');
});

// Routes
app.use('/api/users', require('./routes/users'));
app.use('/api/appointments', require('./routes/appointments'));
app.use('/api/consultations', require('./routes/consultations'));
app.use('/api/medications', require('./routes/medications'));
app.use('/api/pharmacy-inventory', require('./routes/pharmacyInventory'));
app.use('/api/prescriptions', require('./routes/prescriptions'));
app.use('/api/lab-orders', require('./routes/labOrders'));
app.use('/api/lab-results', require('./routes/labResults'));
app.use('/api/bills', require('./routes/bills'));
app.use('/api/payments', require('./routes/payments'));
app.use('/api/admissions', require('./routes/admissions'));
app.use('/api/wards', require('./routes/wards'));
app.use('/api/audit-logs', require('./routes/auditLogs'));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
