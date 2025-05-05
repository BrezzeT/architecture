const mongoose = require('mongoose');

const styleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String,
    required: true
  },
  period: {
    type: String,
    required: true
  },
  characteristics: [String],
  images: [String],
  examples: [{
    name: String,
    location: String,
    image: String,
    description: String
  }]
});

module.exports = mongoose.model('Style', styleSchema); 