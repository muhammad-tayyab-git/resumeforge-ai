package com.resumeforge.backend.dto;

import jakarta.validation.constraints.NotBlank;

/**
 * Sent from the frontend: raw job description text plus optional free-text
 * improvement notes. The resume itself arrives as a multipart file alongside
 * this in the /api/tailor request.
 */
public class TailorRequestDto {

    @NotBlank(message = "jobDescription is required")
    private String jobDescription;

    private String improvementNotes;

    public String getJobDescription() {
        return jobDescription;
    }

    public void setJobDescription(String jobDescription) {
        this.jobDescription = jobDescription;
    }

    public String getImprovementNotes() {
        return improvementNotes;
    }

    public void setImprovementNotes(String improvementNotes) {
        this.improvementNotes = improvementNotes;
    }
}
