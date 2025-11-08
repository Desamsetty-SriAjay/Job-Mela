

package com.example.jobmela.dto;

import com.example.jobmela.entity.Job;
import com.example.jobmela.entity.JobSkill;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Data
public class JobResponse {
    private Long id;
    private String companyName;
    private String location;
    private String jobRole;
    private String jobType;
    private String jobDescription;
    private List<String> requiredSkills; // Keep as List<String> for frontend
    private String companyInformation;
    private LocalDateTime postedAt;
    private LocalDateTime updatedAt;
    private Long postedBy;
    private String postedByName;
    private Boolean isActive;

    public JobResponse(Job job) {
        this.id = job.getId();
        this.companyName = job.getCompanyName();
        this.location = job.getLocation();
        this.jobRole = job.getJobRole();
        this.jobType = job.getJobType();
        this.jobDescription = job.getJobDescription();

        // Convert List<JobSkill> to List<String>
        this.requiredSkills = job.getRequiredSkills().stream()
                .map(JobSkill::getSkill)
                .collect(Collectors.toList());

        this.companyInformation = job.getCompanyInformation();
        this.postedAt = job.getPostedAt();
        this.updatedAt = job.getUpdatedAt();
        this.postedBy = job.getPostedBy().getId();
        this.postedByName = job.getPostedBy().getFullName();
        this.isActive = job.getIsActive();
    }
}