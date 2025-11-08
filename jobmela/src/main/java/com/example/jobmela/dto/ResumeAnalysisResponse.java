package com.example.jobmela.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ResumeAnalysisResponse {
    private int score;
    private String summary;
    private List<String> strengths;
    private List<ImprovementCategory> improvements;
    private AtsOptimization atsOptimization;
}