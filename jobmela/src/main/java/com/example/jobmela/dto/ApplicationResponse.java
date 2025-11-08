package com.example.jobmela.dto;

import com.example.jobmela.entity.Application;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ApplicationResponse {
    private Long id;
    private String fullName;
    private String email;
    private String phoneNumber;
    private String currentCompany;
    private String portfolioUrl;
    private String linkedinUrl;
    private String coverLetter;
    private String resumeFilePath;
    private LocalDateTime appliedAt;
    private JobResponse job;

    public ApplicationResponse(Application application) {
        this.id = application.getId();
        this.fullName = application.getFullName();
        this.email = application.getEmail();
        this.phoneNumber = application.getPhoneNumber();
        this.currentCompany = application.getCurrentCompany();
        this.portfolioUrl = application.getPortfolioUrl();
        this.linkedinUrl = application.getLinkedinUrl();
        this.coverLetter = application.getCoverLetter();
        this.resumeFilePath = application.getResumeFilePath();
        this.appliedAt = application.getAppliedAt();
        this.job = new JobResponse(application.getJob());
    }
}