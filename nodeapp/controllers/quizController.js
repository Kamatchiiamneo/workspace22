// routes/quizRoutes.js
const express = require("express");
const router = express.Router();
const quizController = require("../controllers/quizController");

router.post("/", quizController.addQuiz);
router.get("/", quizController.getQuizzes);

module.exports = router;
