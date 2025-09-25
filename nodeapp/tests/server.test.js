const mongoose = require('mongoose');
const Quiz = require('../models/Quiz');
const { addQuiz, getQuizzes } = require('../controllers/quizController');

describe('Quiz Controller', () => {
  let res;

  beforeEach(() => {
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // ===== GET /api/quizzes =====
  describe('getQuizzes', () => {
    test('should return all quizzes with status 200', async () => {
      const quizzesData = [
        { title: 'Math Quiz', description: 'Basic math' },
        { title: 'Science Quiz', description: 'General science' }
      ];

      Quiz.find = jest.fn().mockResolvedValue(quizzesData);

      await getQuizzes({}, res);

      expect(Quiz.find).toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith(quizzesData);
    });

    test('should handle errors and return 500', async () => {
      const error = new Error('Database error');
      Quiz.find = jest.fn().mockRejectedValue(error);

      await getQuizzes({}, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ error: error.message });
    });
  });

  // ===== POST /api/quizzes =====
  describe('addQuiz', () => {
    test('should add a new quiz and return 201', async () => {
      const quizData = { title: 'History Quiz', description: 'World history' };
      const savedQuiz = { _id: new mongoose.Types.ObjectId(), ...quizData };

      Quiz.prototype.save = jest.fn().mockResolvedValue(savedQuiz);

      const req = { body: quizData };

      await addQuiz(req, res);

      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(savedQuiz);
    });

    test('should handle validation error and return 400', async () => {
      const error = new Error('Validation error');
      Quiz.prototype.save = jest.fn().mockRejectedValue(error);

      const req = { body: { title: '' } };
      await addQuiz(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ error: error.message });
    });
  });

  // ===== Model Validation Tests =====
  describe('Quiz Model Validation', () => {
    test('should validate a quiz with correct data', async () => {
      const validQuiz = new Quiz({ title: 'Geography Quiz', description: 'Countries and Capitals' });
      await expect(validQuiz.validate()).resolves.toBeUndefined();
    });

    test('should throw validation error if title is missing', async () => {
      const invalidQuiz = new Quiz({ description: 'No title' });
      await expect(invalidQuiz.validate()).rejects.toThrow();
    });

    test('should allow missing description', async () => {
      const quizWithoutDescription = new Quiz({ title: 'Math Quiz' });
      await expect(quizWithoutDescription.validate()).resolves.toBeUndefined();
    });
  });

  // ===== Additional GET scenarios =====
  describe('getQuizzes edge cases', () => {
    test('should return empty array if no quizzes exist', async () => {
      Quiz.find = jest.fn().mockResolvedValue([]);
      await getQuizzes({}, res);
      expect(res.json).toHaveBeenCalledWith([]);
    });

    test('should handle database disconnect error', async () => {
      Quiz.find = jest.fn().mockRejectedValue(new Error('Connection lost'));
      await getQuizzes({}, res);
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ error: 'Connection lost' });
    });
  });

  // ===== Additional POST scenarios =====
  describe('addQuiz edge cases', () => {
    test('should throw error if body is empty', async () => {
      Quiz.prototype.save = jest.fn().mockRejectedValue(new Error('No data provided'));
      await addQuiz({ body: {} }, res);
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ error: 'No data provided' });
    });
  });
});
