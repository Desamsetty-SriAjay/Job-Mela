package com.example.jobmela.repository;

import com.example.jobmela.entity.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobRepository extends JpaRepository<Job, Long> {
    List<Job> findByIsActiveTrueOrderByPostedAtDesc();
    List<Job> findByPostedByEmailAndIsActiveTrueOrderByPostedAtDesc(String email);
    List<Job> findByCompanyNameContainingIgnoreCaseAndIsActiveTrue(String companyName);
    List<Job> findByLocationContainingIgnoreCaseAndIsActiveTrue(String location);
    List<Job> findByJobTypeAndIsActiveTrue(String jobType);

    List<Job> findByJobRoleContainingIgnoreCaseAndIsActiveTrue(String jobRole);

    List<Job> findByPostedByEmailOrderByPostedAtDesc(String userEmail);

    List<Job> findByIsActiveTrueAndPostedByEmailNotOrderByPostedAtDesc(String excludeUserEmail);
}