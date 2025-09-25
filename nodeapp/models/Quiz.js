// models/Quiz.js
const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  }
}, {
  timestamps: true
});

// Equivalent of JPA's @Entity
const Quiz = mongoose.model('Quiz', quizSchema);

module.exports = Quiz;
