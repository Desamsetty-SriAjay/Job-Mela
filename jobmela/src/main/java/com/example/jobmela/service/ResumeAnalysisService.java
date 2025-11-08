package com.example.jobmela.service;

import com.example.jobmela.dto.AtsOptimization;
import com.example.jobmela.dto.ImprovementCategory;
import com.example.jobmela.dto.ResumeAnalysisResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class ResumeAnalysisService {

    private final OpenAIService openAIService;
    private final FileTextExtractionService fileTextExtractionService;

    @Value("${app.openai.mock-mode:true}")
    private boolean mockMode;

    public ResumeAnalysisResponse analyzeResume(MultipartFile file, String jobDescription) throws Exception {
        log.info("Analyzing resume: {}, size: {}, mock mode: {}",
                file.getOriginalFilename(), file.getSize(), mockMode);

        if (mockMode) {
            log.info("Using mock analysis data");
            return generateMockAnalysis();
        }

        // Validate file type and extract text
        String resumeText = fileTextExtractionService.extractText(file);

        if (resumeText.trim().isEmpty()) {
            throw new IllegalArgumentException("The uploaded file appears to be empty or couldn't be processed");
        }

        // Call OpenAI service for analysis
        return openAIService.analyzeResume(file, jobDescription);
    }

    private ResumeAnalysisResponse generateMockAnalysis() {
        try {
            // Simulate processing time (1-2 seconds)
            Thread.sleep(1500);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        List<ImprovementCategory> improvements = Arrays.asList(
                new ImprovementCategory(
                        "Formatting & Structure",
                        Arrays.asList(
                                "Add more white space between sections",
                                "Use bullet points instead of paragraphs for experience",
                                "Include a professional summary at the top"
                        )
                ),
                new ImprovementCategory(
                        "Content & Keywords",
                        Arrays.asList(
                                "Missing industry-specific keywords: 'Agile', 'Scrum', 'CI/CD'",
                                "Quantify achievements with metrics and numbers",
                                "Add more action verbs like 'developed', 'managed', 'optimized'"
                        )
                ),
                new ImprovementCategory(
                        "Technical Skills",
                        Arrays.asList(
                                "List programming languages by proficiency level",
                                "Add relevant frameworks and tools",
                                "Include certifications and courses"
                        )
                ),
                new ImprovementCategory(
                        "Professional Experience",
                        Arrays.asList(
                                "Expand on most recent role with more details",
                                "Show career progression more clearly",
                                "Add project accomplishments with results"
                        )
                )
        );

        AtsOptimization atsOptimization = new AtsOptimization(
                75,
                Arrays.asList(
                        "Increase keyword density for target job titles",
                        "Use standard section headings (Experience, Education, Skills)",
                        "Avoid graphics and tables that ATS systems can't read"
                ),
                Arrays.asList("Agile", "Scrum", "CI/CD", "DevOps", "Microservices")
        );

        List<String> strengths = Arrays.asList(
                "Clear contact information",
                "Good education section",
                "Relevant work experience included",
                "Professional formatting",
                "Appropriate length"
        );

        return new ResumeAnalysisResponse(
                78,
                "Good resume with solid foundation. Shows relevant experience but could be optimized for better ATS compatibility and impact.",
                strengths,
                improvements,
                atsOptimization
        );
    }
}