package com.example.jobmela.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Entity
@Table(name = "jobs")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Size(max = 255)
    @Column(name = "company_name", nullable = false)
    private String companyName;

    @NotBlank
    @Size(max = 255)
    @Column(nullable = false)
    private String location;

    @NotBlank
    @Size(max = 255)
    @Column(name = "job_role", nullable = false)
    private String jobRole;

    @NotBlank
    @Size(max = 100)
    @Column(name = "job_type", nullable = false)
    private String jobType;

    @NotBlank
    @Column(name = "job_description", columnDefinition = "TEXT", nullable = false)
    private String jobDescription;

    // Change this to List<JobSkill>
    @OneToMany(mappedBy = "job", cascade = CascadeType.ALL, fetch = FetchType.EAGER, orphanRemoval = true)
    private List<JobSkill> requiredSkills = new ArrayList<>();

    @Column(name = "company_info", columnDefinition = "TEXT")
    private String companyInformation;

    @Column(name = "posted_at")
    private LocalDateTime postedAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "posted_by", nullable = false)
    private User postedBy;

    @Column(name = "is_active")
    private Boolean isActive = true;

    // Helper method to add skills
    public void addSkill(String skillName) {
        JobSkill jobSkill = new JobSkill();
        jobSkill.setSkill(skillName);
        jobSkill.setJob(this);
        this.requiredSkills.add(jobSkill);
    }

    // Helper method to get skill names as list of strings
    public List<String> getSkillNames() {
        return this.requiredSkills.stream()
                .map(JobSkill::getSkill)
                .collect(Collectors.toList());
    }

    @PrePersist
    protected void onCreate() {
        postedAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}