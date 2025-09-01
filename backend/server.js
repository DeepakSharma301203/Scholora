const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
// A more specific CORS configuration is better for security.
// Replace 'http://localhost:5173' with your actual frontend URL if it's different.
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173'], // Add your frontend dev server URL
  allowedHeaders: ['Content-Type', 'Authorization'], // Explicitly allow Authorization header
}));

app.use(express.json());

const DB_URI = process.env.DB_URI;

// Import routes
const studentRoutes = require('./routes/studentRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const formRoutes = require('./routes/formRoutes');
const contentRoutes = require('./routes/contentRoutes');

// Mount routes
app.use('/api/students', studentRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/forms', formRoutes);
app.use('/api/content', contentRoutes);

// Database connection
mongoose.connect(DB_URI)
  .then(() => {
    console.log('MongoDB connected successfully!');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
