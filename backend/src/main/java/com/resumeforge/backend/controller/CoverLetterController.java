package com.resumeforge.backend.controller;

import com.resumeforge.backend.dto.CoverLetterRequestDto;
import com.resumeforge.backend.dto.CoverLetterResponseDto;
import com.resumeforge.backend.service.AiServiceClient;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class CoverLetterController {

    private final AiServiceClient aiServiceClient;

    public CoverLetterController(AiServiceClient aiServiceClient) {
        this.aiServiceClient = aiServiceClient;
    }

    @PostMapping("/cover-letter")
    public CoverLetterResponseDto coverLetter(@Valid @RequestBody CoverLetterRequestDto req) {
        return aiServiceClient.coverLetter(
                req.getResumeText(), req.getJobDescription(), req.getCompanyName(), req.getTone());
    }
}
