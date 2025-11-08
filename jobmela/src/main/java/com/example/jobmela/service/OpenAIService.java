package com.example.jobmela.service;

import com.example.jobmela.dto.ResumeAnalysisResponse;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class OpenAIService {

    @Value("${app.openai.api-key:}")
    private String openAiApiKey;

    @Value("${app.openai.model:gpt-3.5-turbo}")
    private String openAiModel;

    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;
    private final FileTextExtractionService fileTextExtractionService;

    public ResumeAnalysisResponse analyzeResume(MultipartFile file, String jobDescription) throws Exception {
        String resumeText = fileTextExtractionService.extractText(file);
        return callOpenAI(resumeText, jobDescription);
    }

    private ResumeAnalysisResponse callOpenAI(String resumeText, String jobDescription) {
        // Build the request to OpenAI API
        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("model", openAiModel);
        requestBody.put("temperature", 0.1);
        requestBody.put("max_tokens", 2000);

        // Build the prompt
        String prompt = buildAnalysisPrompt(resumeText, jobDescription);

        requestBody.put("messages", new Object[]{
                Map.of("role", "system", "content", "You are a professional resume analyzer. Always respond with valid JSON."),
                Map.of("role", "user", "content", prompt)
        });

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(openAiApiKey);

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(requestBody, headers);

        try {
            String openAiUrl = "https://api.openai.com/v1/chat/completions";
            ResponseEntity<Map> response = restTemplate.exchange(
                    openAiUrl, HttpMethod.POST, request, Map.class);

            Map<String, Object> responseBody = response.getBody();
            if (responseBody != null && responseBody.containsKey("choices")) {
                Map<String, Object> choice = (Map<String, Object>) ((java.util.List) responseBody.get("choices")).get(0);
                Map<String, Object> message = (Map<String, Object>) choice.get("message");
                String content = (String) message.get("content");

                log.info("OpenAI Response: {}", content);
                return objectMapper.readValue(content, ResumeAnalysisResponse.class);
            } else {
                throw new RuntimeException("Invalid response from OpenAI API");
            }
        } catch (Exception e) {
            log.error("Error calling OpenAI API: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to analyze resume with AI service: " + e.getMessage(), e);
        }
    }

    private String buildAnalysisPrompt(String resumeText, String jobDescription) {
        StringBuilder prompt = new StringBuilder();

        prompt.append("""
            Analyze the following resume and provide constructive feedback to improve it. 
            Focus on professional resume standards and ATS (Applicant Tracking System) optimization.
            
            RESUME TEXT:
            """).append(resumeText.substring(0, Math.min(resumeText.length(), 8000))); // Reduced limit

        if (jobDescription != null && !jobDescription.trim().isEmpty()) {
            prompt.append("\n\nTARGET JOB DESCRIPTION:\n").append(jobDescription);
        }

        prompt.append("""
            
            Please analyze the resume and provide feedback in the following JSON format:
            {
                "score": 85,
                "summary": "Overall assessment summary",
                "strengths": ["strength1", "strength2", "strength3"],
                "improvements": [
                    {
                        "category": "Formatting & Structure",
                        "items": ["suggestion1", "suggestion2"]
                    },
                    {
                        "category": "Content & Keywords", 
                        "items": ["suggestion1", "suggestion2"]
                    },
                    {
                        "category": "Technical Skills",
                        "items": ["suggestion1", "suggestion2"]
                    },
                    {
                        "category": "Professional Experience",
                        "items": ["suggestion1", "suggestion2"]
                    }
                ],
                "atsOptimization": {
                    "compatibilityScore": 75,
                    "suggestions": ["suggestion1", "suggestion2"],
                    "missingKeywords": ["keyword1", "keyword2"]
                }
            }
            
            Guidelines for analysis:
            1. Score (0-100): Based on overall quality, content, formatting, and ATS compatibility
            2. Strengths: 3-5 positive aspects of the resume
            3. Improvements: Specific, actionable suggestions organized by category
            4. ATS Optimization: Focus on keyword optimization and technical compatibility
            
            Be constructive, professional, and specific in your feedback.
            Return only valid JSON without any additional text.
            """);

        return prompt.toString();
    }
}