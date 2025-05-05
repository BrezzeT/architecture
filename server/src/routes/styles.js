const router = require('express').Router();
const Style = require('../models/Style');

// Get all styles
router.get('/', async (req, res) => {
  try {
    const styles = await Style.find();
    res.json(styles);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single style
router.get('/:id', async (req, res) => {
  try {
    const style = await Style.findById(req.params.id);
    if (!style) {
      return res.status(404).json({ message: 'Style not found' });
    }
    res.json(style);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create style
router.post('/', async (req, res) => {
  try {
    const style = new Style(req.body);
    await style.save();
    res.status(201).json(style);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update style
router.put('/:id', async (req, res) => {
  try {
    const style = await Style.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!style) {
      return res.status(404).json({ message: 'Style not found' });
    }
    res.json(style);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete style
router.delete('/:id', async (req, res) => {
  try {
    const style = await Style.findByIdAndDelete(req.params.id);
    if (!style) {
      return res.status(404).json({ message: 'Style not found' });
    }
    res.json({ message: 'Style deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 