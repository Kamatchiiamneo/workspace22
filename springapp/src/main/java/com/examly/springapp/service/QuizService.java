package com.examly.springapp.service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.examly.springapp.model.Quiz;
import com.examly.springapp.repository.QuizRepository;

@Service
public class QuizService {
    private final QuizRepository repo;
    public QuizService(QuizRepository repo) { this.repo = repo; }

    public Quiz saveQuiz(Quiz quiz) { return repo.save(quiz); }
    public List<Quiz> getAllQuizzes() { return repo.findAll(); }
}
