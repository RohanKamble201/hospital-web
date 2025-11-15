const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');

// --- 1. IMPORT ALL ROUTES ---
const authRoutes = require('./routes/auth'); 
const patientRoutes = require('./routes/patients'); 
const appointmentRoutes = require('./routes/appointments');
const billingRoutes = require('./routes/billing'); // <-- NEW

dotenv.config();

// --- CONNECT TO MONGODB ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Successfully connected to MongoDB Atlas!'))
  .catch(err => console.error('MongoDB connection error:', err));

const app = express();

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json());

// --- 2. USE ALL ROUTES ---
app.use('/api/auth', authRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/billing', billingRoutes); // <-- NEW

// --- BASIC ROOT ROUTE ---
app.get('/', (req, res) => {
  res.send('Hello from the UPGRADED Hospital Management Backend (v3)!');
});

// --- START SERVER ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});