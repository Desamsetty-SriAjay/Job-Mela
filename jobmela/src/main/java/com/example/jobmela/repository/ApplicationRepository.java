package com.example.jobmela.repository;

import com.example.jobmela.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {

    List<Application> findByApplicantEmailOrderByAppliedAtDesc(String applicantEmail);

    boolean existsByJobIdAndApplicantEmail(Long jobId, String applicantEmail);

    @Query("SELECT a FROM Application a WHERE a.job.id = :jobId AND a.job.postedBy.email = :employerEmail")
    List<Application> findByJobIdAndEmployerEmail(@Param("jobId") Long jobId, @Param("employerEmail") String employerEmail);

    @Query("SELECT a FROM Application a WHERE a.job.postedBy.email = :employerEmail ORDER BY a.appliedAt DESC")
    List<Application> findByEmployerEmailOrderByAppliedAtDesc(@Param("employerEmail") String employerEmail);
}