const express = require('express');
const db = require('./db/db.config'); // This line is crucial
const app = express();
const PORT = 3000;

app.use(express.json());

// A simple test route to check server status
app.get('/', (req, res) => {
  res.send('Welcome to the Hospital Management System API!');
});

// API endpoint to get all patients from the database
app.get('/api/patients', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM patients');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching patients:', error);
    res.status(500).json({ error: 'Failed to retrieve patients' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
