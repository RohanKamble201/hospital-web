const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const Billing = require('../models/billing');

// --- GET ALL BILLS FOR A SPECIFIC PATIENT ---
router.get('/patient/:patientId', auth, async (req, res) => {
    try {
        const bills = await Billing.find({ patient: req.params.patientId })
            .sort({ createdAt: -1 });
        res.json(bills);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// --- ADD A NEW BILL ---
router.post('/', auth, async (req, res) => {
    try {
        const { patient, item, amount } = req.body;

        const newBill = new Billing({
            patient,
            item,
            amount,
            status: 'Pending'
        });

        await newBill.save();
        res.status(201).json(newBill);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// We would add PUT /:id (to mark as paid) and DELETE /:id routes here later.

module.exports = router;