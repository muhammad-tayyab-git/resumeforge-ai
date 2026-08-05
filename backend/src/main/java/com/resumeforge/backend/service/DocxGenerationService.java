package com.resumeforge.backend.service;

import com.resumeforge.backend.dto.TailorResponseDto;
import org.apache.poi.xwpf.usermodel.*;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;

/**
 * Renders a tailored resume result into a downloadable .docx file.
 *
 * Deliberately minimal formatting (headings + bullet paragraphs) rather than trying
 * to reproduce the user's original resume layout — the tailored content is meant to
 * be copied into their existing template, not to replace it wholesale.
 */
@Service
public class DocxGenerationService {

    public byte[] generate(TailorResponseDto result) {
        try (XWPFDocument doc = new XWPFDocument(); ByteArrayOutputStream out = new ByteArrayOutputStream()) {

            addHeading(doc, "Summary");
            addParagraph(doc, result.summary());

            addHeading(doc, "Skills");
            addBulletList(doc, result.skills());

            addHeading(doc, "Project / Experience Bullets");
            addBulletList(doc, result.projectBullets());

            addHeading(doc, "ATS Score: " + result.atsScore() + " / 100");

            doc.write(out);
            return out.toByteArray();
        } catch (IOException e) {
            throw new IllegalStateException("Failed to generate DOCX: " + e.getMessage(), e);
        }
    }

    private void addHeading(XWPFDocument doc, String text) {
        XWPFParagraph p = doc.createParagraph();
        p.setSpacingBefore(200);
        XWPFRun run = p.createRun();
        run.setText(text);
        run.setBold(true);
        run.setFontSize(14);
        run.setColor("1F3A5F");
    }

    private void addParagraph(XWPFDocument doc, String text) {
        XWPFParagraph p = doc.createParagraph();
        XWPFRun run = p.createRun();
        run.setText(text);
        run.setFontSize(11);
    }

    private void addBulletList(XWPFDocument doc, java.util.List<String> items) {
        for (String item : items) {
            XWPFParagraph p = doc.createParagraph();
            p.setIndentationLeft(360);
            XWPFRun run = p.createRun();
            run.setText("• " + item);
            run.setFontSize(11);
        }
    }
}
