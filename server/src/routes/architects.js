const router = require('express').Router();
const Architect = require('../models/Architect');

// Get all architects
router.get('/', async (req, res) => {
  try {
    const architects = await Architect.find();
    res.json(architects);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single architect
router.get('/:id', async (req, res) => {
  try {
    const architect = await Architect.findById(req.params.id);
    if (!architect) {
      return res.status(404).json({ message: 'Architect not found' });
    }
    res.json(architect);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create architect
router.post('/', async (req, res) => {
  try {
    const architect = new Architect(req.body);
    await architect.save();
    res.status(201).json(architect);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update architect
router.put('/:id', async (req, res) => {
  try {
    const architect = await Architect.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!architect) {
      return res.status(404).json({ message: 'Architect not found' });
    }
    res.json(architect);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete architect
router.delete('/:id', async (req, res) => {
  try {
    const architect = await Architect.findByIdAndDelete(req.params.id);
    if (!architect) {
      return res.status(404).json({ message: 'Architect not found' });
    }
    res.json({ message: 'Architect deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 