package com.resumeforge.backend.service;

import org.apache.tika.Tika;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

/**
 * Extracts plain text from an uploaded resume file (PDF, DOCX, etc.) using
 * Apache Tika so the ai-service only ever deals with plain text.
 */
@Service
public class ResumeParsingService {

    private final Tika tika = new Tika();

    public String extractText(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Resume file is required");
        }
        try {
            return tika.parseToString(file.getInputStream());
        } catch (IOException | org.apache.tika.exception.TikaException e) {
            throw new IllegalStateException("Failed to parse resume file: " + e.getMessage(), e);
        }
    }
}
