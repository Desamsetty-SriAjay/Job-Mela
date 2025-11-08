package com.example.jobmela.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AtsOptimization {
    private int compatibilityScore;
    private List<String> suggestions;
    private List<String> missingKeywords;
}