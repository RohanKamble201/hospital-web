const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
  // Basic patient info
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  dateOfBirth: {
    type: Date,
    required: true,
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
  },
  
  // Contact info
  contactPhone: {
    type: String,
  },
  contactEmail: {
    type: String,
  },
  
  // Medical info
  medicalHistory: {
    type: String,
    default: '',
  },
  
  // You could also link a patient to a specific doctor (User)
  // assignedDoctor: {
  //   type: mongoose.Schema.Types.ObjectId,
  //   ref: 'User' 
  // },

}, { timestamps: true }); // Adds createdAt and updatedAt

module.exports = mongoose.model('Patient', PatientSchema);