package com.examly.springapp.controller;

import java.util.List;
import org.springframework.web.bind.annotation.*;
import com.examly.springapp.model.Quiz;
import com.examly.springapp.service.QuizService;

@RestController
@RequestMapping("/api/quizzes")
@CrossOrigin("*")
public class QuizController {
    private final QuizService service;

    public QuizController(QuizService service) { 
        this.service = service; 
    }

    @PostMapping
    public Quiz addQuiz(@RequestBody Quiz quiz) {
        return service.saveQuiz(quiz);
    }

    @GetMapping
    public List<Quiz> getQuizzes() {
        return service.getAllQuizzes();
    }
}