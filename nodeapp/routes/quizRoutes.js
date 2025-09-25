const express = require("express");
const router = express.Router();
const quizController = require("../controllers/quizController");

// POST /api/quizzes → add a quiz
router.post("/", quizController.addQuiz);

// GET /api/quizzes → get all quizzes
router.get("/", quizController.getQuizzes);

module.exports = router;
