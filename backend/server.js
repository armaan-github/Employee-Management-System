const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Define routes
const authRoutes = require('./routes/auth');
const employeeRoutes = require('./routes/employees');

app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);

// Default route
app.get('/', (req, res) => {
  res.send('Employee Management System API is running');
});

// Connect to MongoDB
const PORT = process.env.PORT || 5001; // Changed port to 5001 to avoid conflicts
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/employee_management';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });