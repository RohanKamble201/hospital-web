const express = require('express');
const router = express.Router();
const Patient = require('../models/patient');
const Appointment = require('../models/appointment'); // <-- Need this to delete related data
const Billing = require('../models/billing');       // <-- Need this to delete related data
const auth = require('../middleware/authMiddleware');

// GET ALL PATIENTS (Protected)
router.get('/', auth, async (req, res) => {
    try {
        const patients = await Patient.find().sort({ createdAt: -1 });
        res.json(patients);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// ADD A NEW PATIENT (Protected)
router.post('/', auth, async (req, res) => {
    try {
        const { firstName, lastName, dateOfBirth, gender, contactPhone, medicalHistory } = req.body;
        const newPatient = new Patient({
            firstName, lastName, dateOfBirth, gender, contactPhone, medicalHistory
        });
        await newPatient.save();
        res.status(201).json(newPatient);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// GET A SINGLE PATIENT BY ID (Protected)
router.get('/:id', auth, async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);
        if (!patient) {
            return res.status(404).json({ message: 'Patient not found' });
        }
        res.json(patient);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// --- NEW ---
// DELETE A PATIENT BY ID (Protected)
router.delete('/:id', auth, async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);
        if (!patient) {
            return res.status(404).json({ message: 'Patient not found' });
        }

        // Delete the patient
        await Patient.findByIdAndDelete(req.params.id);
        
        // Also delete all related appointments and bills
        await Appointment.deleteMany({ patient: req.params.id });
        await Billing.deleteMany({ patient: req.params.id });

        res.json({ message: 'Patient and all related records deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});


module.exports = router;