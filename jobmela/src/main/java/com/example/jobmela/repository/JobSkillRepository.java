package com.example.jobmela.repository;

import com.example.jobmela.entity.JobSkill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface JobSkillRepository extends JpaRepository<JobSkill, Long> {
    void deleteByJobId(Long jobId);
}