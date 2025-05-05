const mongoose = require('mongoose');

const architectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  projects: [{
    name: String,
    description: String,
    image: String,
    year: Number
  }],
  style: {
    type: String,
    required: true
  },
  period: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Architect', architectSchema); 