const express = require('express');
const Patient = require('../models/patient');
const router = express.Router();

// Create a new patient
router.post('/', async (req, res) => {
    try {
        const newPatient = await Patient.create(req.body);
        res.status(201).json(newPatient);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error creating patient', error: error.message });
    }
});

// Get all patients
router.get('/', async (req, res) => {
    try {
        const patients = await Patient.findAll();
        res.status(200).json(patients);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error retrieving patients', error: error.message });
    }
});

// Get patient by ID
router.get('/:id', async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);
        if (patient) {
            res.status(200).json(patient);
        } else {
            res.status(404).json({ message: 'Patient not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error retrieving patient', error: error.message });
    }
});

// Update a patient
router.put('/:id', async (req, res) => {
    try {
        const updatedPatient = await Patient.update(req.params.id, req.body);
        if (updatedPatient) {
            res.status(200).json(updatedPatient);
        } else {
            res.status(404).json({ message: 'Patient not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error updating patient', error: error.message });
    }
});

// Delete a patient
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Patient.delete(req.params.id);
        if (deleted) {
            res.status(204).send(); // No content
        } else {
            res.status(404).json({ message: 'Patient not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error deleting patient', error: error.message });
    }
});

// Search patients
router.get('/search/:query', async (req, res) => {
    try {
        const patients = await Patient.search(req.params.query);
        res.status(200).json(patients);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error searching patients', error: error.message });
    }
});

module.exports = router;