package com.resumeforge.backend.controller;

import com.resumeforge.backend.dto.TailorResponseDto;
import com.resumeforge.backend.service.DocxGenerationService;
import jakarta.validation.Valid;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class DocxController {

    private final DocxGenerationService docxGenerationService;

    public DocxController(DocxGenerationService docxGenerationService) {
        this.docxGenerationService = docxGenerationService;
    }

    /**
     * Takes the already-tailored result (as returned by /api/tailor) and renders it
     * as a downloadable .docx. Kept as a separate call, rather than bundled into
     * /api/tailor, so the frontend can re-download without re-running the LLM.
     */
    @PostMapping("/resume/docx")
    public ResponseEntity<byte[]> downloadDocx(@Valid @RequestBody TailorResponseDto result) {
        byte[] docxBytes = docxGenerationService.generate(result);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.parseMediaType(
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document"));
        headers.setContentDisposition(
                ContentDisposition.attachment().filename("tailored-resume.docx").build());

        return ResponseEntity.ok().headers(headers).body(docxBytes);
    }
}
