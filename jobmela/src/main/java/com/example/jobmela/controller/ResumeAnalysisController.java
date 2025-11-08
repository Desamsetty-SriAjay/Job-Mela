package com.example.jobmela.controller;

import com.example.jobmela.dto.ApiResponse;

import com.example.jobmela.dto.ResumeAnalysisResponse;
import com.example.jobmela.service.ResumeAnalysisService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/resume")
@RequiredArgsConstructor
@Slf4j
public class ResumeAnalysisController {

    private final ResumeAnalysisService resumeAnalysisService;

    @PostMapping("/analyze")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<ApiResponse<ResumeAnalysisResponse>> analyzeResume(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "jobDescription", required = false) String jobDescription) {

        try {
            log.info("Analyzing resume: {}, size: {}", file.getOriginalFilename(), file.getSize());

            // Validate file
            if (file.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(ApiResponse.error("File cannot be empty"));
            }

            // Validate file type
            String contentType = file.getContentType();
            if (!isSupportedFileType(contentType)) {
                return ResponseEntity.badRequest()
                        .body(ApiResponse.error("Unsupported file type. Please upload PDF, DOC, DOCX, or TXT"));
            }

            // Validate file size (5MB max)
            if (file.getSize() > 5 * 1024 * 1024) {
                return ResponseEntity.badRequest()
                        .body(ApiResponse.error("File size too large. Maximum size is 5MB"));
            }

            ResumeAnalysisResponse analysis = resumeAnalysisService.analyzeResume(file, jobDescription);
            return ResponseEntity.ok(ApiResponse.success("Resume analyzed successfully", analysis));

        } catch (Exception e) {
            log.error("Error analyzing resume: {}", e.getMessage(), e);
            return ResponseEntity.internalServerError()
                    .body(ApiResponse.error("Failed to analyze resume: " + e.getMessage()));
        }
    }

    private boolean isSupportedFileType(String contentType) {
        return contentType != null && (
                contentType.equals("application/pdf") ||
                        contentType.equals("application/msword") ||
                        contentType.equals("application/vnd.openxmlformats-officedocument.wordprocessingml.document") ||
                        contentType.equals("text/plain")
        );
    }
}