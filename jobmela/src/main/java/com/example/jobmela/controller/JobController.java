package com.example.jobmela.controller;

import com.example.jobmela.dto.ApiResponse;
import com.example.jobmela.dto.JobRequest;
import com.example.jobmela.dto.JobResponse;
import com.example.jobmela.service.JobService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
public class JobController {

    private final JobService jobService;

    @PostMapping
    public ResponseEntity<ApiResponse<JobResponse>> createJob(@Valid @RequestBody JobRequest jobRequest,
                                                              Authentication authentication) {
        try {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            String userEmail = userDetails.getUsername();

            JobResponse job = jobService.createJob(jobRequest, userEmail);
            return ResponseEntity.ok(ApiResponse.success("Job posted successfully", job));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Update this endpoint to accept authentication and exclude current user's jobs
    @GetMapping("/public/all")
    public ResponseEntity<ApiResponse<List<JobResponse>>> getAllJobs(Authentication authentication) {
        try {
            String excludeUserEmail = null;
            if (authentication != null) {
                UserDetails userDetails = (UserDetails) authentication.getPrincipal();
                excludeUserEmail = userDetails.getUsername();
            }

            List<JobResponse> jobs = jobService.getAllActiveJobs(excludeUserEmail);
            return ResponseEntity.ok(ApiResponse.success("Jobs fetched successfully", jobs));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/my-jobs")
    public ResponseEntity<ApiResponse<List<JobResponse>>> getMyJobs(Authentication authentication) {
        try {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            String userEmail = userDetails.getUsername();

            List<JobResponse> jobs = jobService.getJobsByUser(userEmail);
            return ResponseEntity.ok(ApiResponse.success("My jobs fetched successfully", jobs));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/public/search/company")
    public ResponseEntity<ApiResponse<List<JobResponse>>> searchJobsByCompany(@RequestParam String companyName) {
        try {
            List<JobResponse> jobs = jobService.searchJobsByCompany(companyName);
            return ResponseEntity.ok(ApiResponse.success("Jobs fetched successfully", jobs));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/public/search/location")
    public ResponseEntity<ApiResponse<List<JobResponse>>> searchJobsByLocation(@RequestParam String location) {
        try {
            List<JobResponse> jobs = jobService.searchJobsByLocation(location);
            return ResponseEntity.ok(ApiResponse.success("Jobs fetched successfully", jobs));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/public/search/role")
    public ResponseEntity<ApiResponse<List<JobResponse>>> searchJobsByRole(@RequestParam String jobRole) {
        try {
            List<JobResponse> jobs = jobService.searchJobsByRole(jobRole);
            return ResponseEntity.ok(ApiResponse.success("Jobs fetched successfully", jobs));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/public/type")
    public ResponseEntity<ApiResponse<List<JobResponse>>> getJobsByType(@RequestParam String jobType) {
        try {
            List<JobResponse> jobs = jobService.getJobsByType(jobType);
            return ResponseEntity.ok(ApiResponse.success("Jobs fetched successfully", jobs));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
    // Add this to your existing JobController
    @GetMapping("/public/{jobId}")
    public ResponseEntity<ApiResponse<JobResponse>> getJobById(@PathVariable Long jobId) {
        try {
            JobResponse job = jobService.getJobById(jobId);
            return ResponseEntity.ok(ApiResponse.success("Job fetched successfully", job));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Add delete endpoint
    @DeleteMapping("/{jobId}")
    public ResponseEntity<ApiResponse<Void>> deleteJob(@PathVariable Long jobId, Authentication authentication) {
        try {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            String userEmail = userDetails.getUsername();

            jobService.deleteJob(jobId, userEmail);
            return ResponseEntity.ok(ApiResponse.success("Job deleted successfully", null));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}