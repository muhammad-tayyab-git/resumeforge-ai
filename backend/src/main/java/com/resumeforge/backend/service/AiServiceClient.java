package com.resumeforge.backend.service;

import com.resumeforge.backend.dto.TailorResponseDto;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

/**
 * Calls the Python ai-service's /tailor endpoint and maps its response into
 * our backend DTO. Kept as a thin HTTP client so the backend never talks to
 * OpenAI directly.
 */
@Service
public class AiServiceClient {

    private final RestClient restClient;

    public AiServiceClient(@Value("${ai-service.base-url}") String aiServiceBaseUrl) {
        this.restClient = RestClient.builder()
                .baseUrl(aiServiceBaseUrl)
                .build();
    }

    @SuppressWarnings("unchecked")
    public TailorResponseDto tailor(String resumeText, String jobDescription, String improvementNotes) {
        Map<String, Object> body = Map.of(
                "resume_text", resumeText,
                "job_description", jobDescription,
                "improvement_notes", improvementNotes == null ? "" : improvementNotes
        );

        Map<String, Object> response = restClient.post()
                .uri("/tailor")
                .body(body)
                .retrieve()
                .body(Map.class);

        Map<String, Object> tailored = (Map<String, Object>) response.get("tailored");

        return new TailorResponseDto(
                (String) tailored.get("summary"),
                (List<String>) tailored.get("skills"),
                (List<String>) tailored.get("project_bullets"),
                (Integer) response.get("ats_score"),
                (List<String>) response.get("matched_keywords"),
                (List<String>) response.get("missing_keywords")
        );
    }
}
