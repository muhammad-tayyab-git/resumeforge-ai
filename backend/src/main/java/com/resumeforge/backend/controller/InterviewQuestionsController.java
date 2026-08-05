package com.resumeforge.backend.controller;

import com.resumeforge.backend.dto.InterviewQuestionsRequestDto;
import com.resumeforge.backend.dto.InterviewQuestionsResponseDto;
import com.resumeforge.backend.service.AiServiceClient;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class InterviewQuestionsController {

    private final AiServiceClient aiServiceClient;

    public InterviewQuestionsController(AiServiceClient aiServiceClient) {
        this.aiServiceClient = aiServiceClient;
    }

    @PostMapping("/interview-questions")
    public InterviewQuestionsResponseDto interviewQuestions(@Valid @RequestBody InterviewQuestionsRequestDto req) {
        return aiServiceClient.interviewQuestions(req.getJobDescription(), req.getResumeText());
    }
}
