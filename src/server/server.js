const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Load doctor data from JSON file
const doctorsPath = path.join(__dirname, 'data', 'doctors.json');
let doctors = [];

try {
  const data = fs.readFileSync(doctorsPath, 'utf8');
  doctors = JSON.parse(data);
} catch (error) {
  console.error('Error loading doctor data:', error);
}

// GET all doctors
app.get('/api/doctors', (req, res) => {
  res.json(doctors);
});

// GET doctor by ID
app.get('/api/doctors/:id', (req, res) => {
  const doctor = doctors.find(doc => doc.id === req.params.id);
  if (doctor) {
    res.json(doctor);
  } else {
    res.status(404).json({ message: 'Doctor not found' });
  }
});

// POST book appointment
app.post('/api/appointments', (req, res) => {
  const { name, email, date, time, doctorId } = req.body;

  if (!name || !email || !date || !time || !doctorId) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  // In production: save to database
  console.log(`✅ Appointment booked:
  Patient: ${name}
  Email: ${email}
  Doctor ID: ${doctorId}
  Date: ${date}
  Time: ${time}`);

  res.status(201).json({ message: 'Appointment booked successfully' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
