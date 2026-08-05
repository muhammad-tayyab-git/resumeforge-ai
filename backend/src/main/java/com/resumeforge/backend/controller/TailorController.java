package com.resumeforge.backend.controller;

import com.resumeforge.backend.dto.TailorResponseDto;
import com.resumeforge.backend.service.AiServiceClient;
import com.resumeforge.backend.service.ResumeParsingService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api")
public class TailorController {

    private final ResumeParsingService resumeParsingService;
    private final AiServiceClient aiServiceClient;

    public TailorController(ResumeParsingService resumeParsingService, AiServiceClient aiServiceClient) {
        this.resumeParsingService = resumeParsingService;
        this.aiServiceClient = aiServiceClient;
    }

    @PostMapping(value = "/tailor", consumes = "multipart/form-data")
    public TailorResponseDto tailor(
            @RequestPart("resume") MultipartFile resume,
            @RequestParam("jobDescription") String jobDescription,
            @RequestParam(value = "improvementNotes", required = false) String improvementNotes
    ) {
        String resumeText = resumeParsingService.extractText(resume);
        return aiServiceClient.tailor(resumeText, jobDescription, improvementNotes);
    }

    @GetMapping("/health")
    public String health() {
        return "ok";
    }
}
