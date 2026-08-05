package com.resumeforge.backend.dto;

import jakarta.validation.constraints.NotBlank;

public class CoverLetterRequestDto {

    @NotBlank(message = "resumeText is required")
    private String resumeText;

    @NotBlank(message = "jobDescription is required")
    private String jobDescription;

    private String companyName;

    private String tone = "professional";

    public String getResumeText() { return resumeText; }
    public void setResumeText(String resumeText) { this.resumeText = resumeText; }

    public String getJobDescription() { return jobDescription; }
    public void setJobDescription(String jobDescription) { this.jobDescription = jobDescription; }

    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public String getTone() { return tone; }
    public void setTone(String tone) { this.tone = tone; }
}
