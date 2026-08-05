package com.resumeforge.backend.dto;

import java.util.List;

public record TailorResponseDto(
        String summary,
        List<String> skills,
        List<String> projectBullets,
        int atsScore,
        List<String> matchedKeywords,
        List<String> missingKeywords
) {}
