// controllers/quizController.js
const Quiz = require('../models/Quiz');

// Add a new quiz (POST /api/quizzes)
const addQuiz = async (req, res) => {
  try {
    const quiz = new Quiz(req.body);
    const savedQuiz = await quiz.save();
    res.status(201).json(savedQuiz);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all quizzes (GET /api/quizzes)
const getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find();
    res.json(quizzes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { addQuiz, getAllQuizzes };
