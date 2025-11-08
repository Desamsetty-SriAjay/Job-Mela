package com.example.jobmela.controller;

import com.example.jobmela.dto.ApiResponse;
import com.example.jobmela.dto.ApplicationRequest;
import com.example.jobmela.dto.ApplicationResponse;
import com.example.jobmela.service.JobService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class ApplicationController {

    private final JobService jobService;

    @PostMapping("/job/{jobId}")
    public ResponseEntity<ApiResponse<ApplicationResponse>> applyForJob(
            @PathVariable Long jobId,
            @RequestPart("application") ApplicationRequest applicationRequest,
            @RequestPart("resume") MultipartFile resumeFile,
            Authentication authentication) {
        try {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            String applicantEmail = userDetails.getUsername();

            ApplicationResponse application = jobService.applyForJob(jobId, applicationRequest, resumeFile, applicantEmail);
            return ResponseEntity.ok(ApiResponse.success("Application submitted successfully", application));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/my-applications")
    public ResponseEntity<ApiResponse<List<ApplicationResponse>>> getMyApplications(Authentication authentication) {
        try {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            String applicantEmail = userDetails.getUsername();

            List<ApplicationResponse> applications = jobService.getApplicationsByApplicant(applicantEmail);
            return ResponseEntity.ok(ApiResponse.success("Applications fetched successfully", applications));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/employer/applications")
    public ResponseEntity<ApiResponse<List<ApplicationResponse>>> getEmployerApplications(Authentication authentication) {
        try {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            String employerEmail = userDetails.getUsername();

            List<ApplicationResponse> applications = jobService.getApplicationsByEmployer(employerEmail);
            return ResponseEntity.ok(ApiResponse.success("Applications fetched successfully", applications));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/job/{jobId}")
    public ResponseEntity<ApiResponse<List<ApplicationResponse>>> getApplicationsForJob(
            @PathVariable Long jobId,
            Authentication authentication) {
        try {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            String employerEmail = userDetails.getUsername();

            List<ApplicationResponse> applications = jobService.getApplicationsForJob(jobId, employerEmail);
            return ResponseEntity.ok(ApiResponse.success("Applications fetched successfully", applications));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/{applicationId}")
    public ResponseEntity<ApiResponse<Void>> deleteApplication(
            @PathVariable Long applicationId,
            Authentication authentication) {
        try {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            String userEmail = userDetails.getUsername();

            jobService.deleteApplication(applicationId, userEmail);
            return ResponseEntity.ok(ApiResponse.success("Application deleted successfully", null));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}