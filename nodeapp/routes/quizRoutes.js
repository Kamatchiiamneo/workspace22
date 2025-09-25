// controllers/quizRouter.js
const express = require('express');
const router = express.Router();
const quizService = require('../services/quizService');

// POST /api/quizzes  → add a new quiz
router.post('/', async (req, res) => {
  try {
    const quiz = await quizService.saveQuiz(req.body);
    res.status(201).json(quiz);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/quizzes  → get all quizzes
router.get('/', async (req, res) => {
  try {
    const quizzes = await quizService.getAllQuizzes();
    res.json(quizzes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
