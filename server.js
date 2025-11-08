const express = require('express');
const dotenv = require('dotenv');
const patientRoutes = require('./routes/patient');
const { connectDb } = require('./config/db'); // Import the database connection function

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to the database
connectDb();

app.use(express.json()); // For parsing application/json

// Routes
app.use('/api/patients', patientRoutes);

// Basic error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});