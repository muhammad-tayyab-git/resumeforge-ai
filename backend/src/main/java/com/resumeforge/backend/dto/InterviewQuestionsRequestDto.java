package com.resumeforge.backend.dto;

import jakarta.validation.constraints.NotBlank;

public class InterviewQuestionsRequestDto {

    @NotBlank(message = "jobDescription is required")
    private String jobDescription;

    private String resumeText;

    public String getJobDescription() { return jobDescription; }
    public void setJobDescription(String jobDescription) { this.jobDescription = jobDescription; }

    public String getResumeText() { return resumeText; }
    public void setResumeText(String resumeText) { this.resumeText = resumeText; }
}
