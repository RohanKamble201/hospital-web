const express = require('express');
const router = express.Router();
const Appointment = require('../models/appointment');
const auth = require('../middleware/authMiddleware');

// GET ALL APPOINTMENTS (Protected)
// We use .populate() to get the patient and doctor's info, not just their IDs
router.get('/', auth, async (req, res) => {
    try {
        const appointments = await Appointment.find()
            .populate('patient', 'firstName lastName') // Get patient's name
            .populate('doctor', 'email') // Get doctor's email
            .sort({ appointmentDate: 1 }); // Show upcoming first
        res.json(appointments);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// BOOK A NEW APPOINTMENT (Protected)
router.post('/', auth, async (req, res) => {
    try {
        const { patient, appointmentDate, reason } = req.body;
        // The doctor is the logged-in user (from our auth middleware)
        const doctor = req.user.userId; 

        const newAppointment = new Appointment({
            patient,
            doctor,
            appointmentDate,
            reason
        });

        await newAppointment.save();
        
        // Send back the populated appointment
        const populatedAppointment = await Appointment.findById(newAppointment._id)
            .populate('patient', 'firstName lastName')
            .populate('doctor', 'email');
            
        res.status(201).json(populatedAppointment);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// GET ALL APPOINTMENTS FOR A SPECIFIC PATIENT (Protected)
router.get('/patient/:patientId', auth, async (req, res) => {
    try {
        const appointments = await Appointment.find({ patient: req.params.patientId })
            .populate('doctor', 'email')
            .sort({ appointmentDate: -1 }); // Show most recent first
        res.json(appointments);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;