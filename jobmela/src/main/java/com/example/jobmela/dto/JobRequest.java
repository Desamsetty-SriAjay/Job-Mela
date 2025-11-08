package com.example.jobmela.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.List;

@Data
public class JobRequest {

    @NotBlank(message = "Company name is required")
    @Size(max = 255, message = "Company name must not exceed 255 characters")
    private String companyName;

    @NotBlank(message = "Location is required")
    @Size(max = 255, message = "Location must not exceed 255 characters")
    private String location;

    @NotBlank(message = "Job type is required")
    @Size(max = 100, message = "Job type must not exceed 100 characters")
    private String jobType;

    @NotBlank(message = "Job role is required")
    @Size(max = 255, message = "Job role must not exceed 255 characters")
    private String jobRole;

    @NotBlank(message = "Job description is required")
    private String jobDescription;

    @NotNull(message = "Required skills cannot be null")
    private List<String> requiredSkills;

    private String companyInformation;
}