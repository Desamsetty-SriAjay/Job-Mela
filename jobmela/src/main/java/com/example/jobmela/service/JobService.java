package com.example.jobmela.service;

import com.example.jobmela.dto.ApplicationRequest;
import com.example.jobmela.dto.ApplicationResponse;
import com.example.jobmela.dto.JobRequest;
import com.example.jobmela.dto.JobResponse;
import com.example.jobmela.entity.Application;
import com.example.jobmela.entity.Job;

import com.example.jobmela.entity.User;
import com.example.jobmela.repository.ApplicationRepository;
import com.example.jobmela.repository.JobRepository;
import com.example.jobmela.repository.JobSkillRepository;
import com.example.jobmela.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;


import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class JobService {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final ApplicationRepository applicationRepository;
    private final FileStorageService fileStorageService;
    private final JobSkillRepository jobSkillRepository;

    public JobResponse createJob(JobRequest jobRequest, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Job job = new Job();
        job.setCompanyName(jobRequest.getCompanyName());
        job.setLocation(jobRequest.getLocation());
        job.setJobType(jobRequest.getJobType());
        job.setJobRole(jobRequest.getJobRole());
        job.setJobDescription(jobRequest.getJobDescription());
        job.setCompanyInformation(jobRequest.getCompanyInformation());
        job.setPostedBy(user);

        // Handle skills conversion from List<String> to List<JobSkill>
        if (jobRequest.getRequiredSkills() != null) {
            for (String skillName : jobRequest.getRequiredSkills()) {
                job.addSkill(skillName);
            }
        }

        Job savedJob = jobRepository.save(job);
        return new JobResponse(savedJob);
    }

    public List<JobResponse> getAllActiveJobs(String excludeUserEmail) {
        List<Job> jobs;
        if (excludeUserEmail != null && !excludeUserEmail.isEmpty()) {
            jobs = jobRepository.findByIsActiveTrueAndPostedByEmailNotOrderByPostedAtDesc(excludeUserEmail);
        } else {
            jobs = jobRepository.findByIsActiveTrueOrderByPostedAtDesc();
        }

        return jobs.stream()
                .map(JobResponse::new)
                .collect(Collectors.toList());
    }

    public List<JobResponse> getJobsByUser(String userEmail) {
        List<Job> jobs = jobRepository.findByPostedByEmailOrderByPostedAtDesc(userEmail);
        return jobs.stream()
                .map(JobResponse::new)
                .collect(Collectors.toList());
    }

    public List<JobResponse> searchJobsByCompany(String companyName) {
        List<Job> jobs = jobRepository.findByCompanyNameContainingIgnoreCaseAndIsActiveTrue(companyName);
        return jobs.stream()
                .map(JobResponse::new)
                .collect(Collectors.toList());
    }

    public List<JobResponse> searchJobsByLocation(String location) {
        List<Job> jobs = jobRepository.findByLocationContainingIgnoreCaseAndIsActiveTrue(location);
        return jobs.stream()
                .map(JobResponse::new)
                .collect(Collectors.toList());
    }

    public List<JobResponse> getJobsByType(String jobType) {
        List<Job> jobs = jobRepository.findByJobTypeAndIsActiveTrue(jobType);
        return jobs.stream()
                .map(JobResponse::new)
                .collect(Collectors.toList());
    }

    public List<JobResponse> searchJobsByRole(String jobRole) {
        List<Job> jobs = jobRepository.findByJobRoleContainingIgnoreCaseAndIsActiveTrue(jobRole);
        return jobs.stream()
                .map(JobResponse::new)
                .collect(Collectors.toList());
    }

    public void deleteJob(Long jobId, String userEmail) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        if (!job.getPostedBy().getEmail().equals(userEmail)) {
            throw new RuntimeException("You are not authorized to delete this job");
        }

        // Delete associated skills first
        jobSkillRepository.deleteByJobId(jobId);
        jobRepository.delete(job);
    }

    public byte[] getResumeFile(String fileName) {
        return fileStorageService.loadFile(fileName);
    }

    public void deleteApplication(Long applicationId, String userEmail) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        if (!application.getJob().getPostedBy().getEmail().equals(userEmail)) {
            throw new RuntimeException("You are not authorized to delete this application");
        }

        if (application.getResumeFilePath() != null) {
            fileStorageService.deleteFile(application.getResumeFilePath());
        }

        applicationRepository.delete(application);
    }

    public JobResponse getJobById(Long jobId) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));
        return new JobResponse(job);
    }

    public ApplicationResponse applyForJob(Long jobId, ApplicationRequest applicationRequest,
                                           MultipartFile resumeFile, String applicantEmail) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        User applicant = userRepository.findByEmail(applicantEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (applicationRepository.existsByJobIdAndApplicantEmail(jobId, applicantEmail)) {
            throw new RuntimeException("You have already applied for this job");
        }

        String resumeFilePath = fileStorageService.storeFile(resumeFile);

        Application application = new Application();
        application.setFullName(applicationRequest.getFullName());
        application.setEmail(applicationRequest.getEmail());
        application.setPhoneNumber(applicationRequest.getPhoneNumber());
        application.setCurrentCompany(applicationRequest.getCurrentCompany());
        application.setPortfolioUrl(applicationRequest.getPortfolioUrl());
        application.setLinkedinUrl(applicationRequest.getLinkedinUrl());
        application.setCoverLetter(applicationRequest.getCoverLetter());
        application.setResumeFilePath(resumeFilePath);
        application.setJob(job);
        application.setApplicant(applicant);

        Application savedApplication = applicationRepository.save(application);
        return new ApplicationResponse(savedApplication);
    }

    public List<ApplicationResponse> getApplicationsForJob(Long jobId, String employerEmail) {
        List<Application> applications = applicationRepository.findByJobIdAndEmployerEmail(jobId, employerEmail);
        return applications.stream()
                .map(ApplicationResponse::new)
                .collect(Collectors.toList());
    }

    public List<ApplicationResponse> getApplicationsByEmployer(String employerEmail) {
        List<Application> applications = applicationRepository.findByEmployerEmailOrderByAppliedAtDesc(employerEmail);
        return applications.stream()
                .map(ApplicationResponse::new)
                .collect(Collectors.toList());
    }

    public List<ApplicationResponse> getApplicationsByApplicant(String applicantEmail) {
        List<Application> applications = applicationRepository.findByApplicantEmailOrderByAppliedAtDesc(applicantEmail);
        return applications.stream()
                .map(ApplicationResponse::new)
                .collect(Collectors.toList());
    }
}