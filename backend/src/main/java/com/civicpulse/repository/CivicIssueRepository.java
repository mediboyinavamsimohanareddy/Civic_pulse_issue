package com.civicpulse.repository;

import com.civicpulse.entity.CivicIssue;
import com.civicpulse.enums.IssueCategory;
import com.civicpulse.enums.IssuePriority;
import com.civicpulse.enums.IssueStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CivicIssueRepository extends JpaRepository<CivicIssue, Long> {

    List<CivicIssue> findByUserIdOrderByCreatedAtDesc(Long userId);

    List<CivicIssue> findByStatusNot(IssueStatus status);

    List<CivicIssue> findByCategoryAndStatusNot(IssueCategory category, IssueStatus status);

    long countByStatus(IssueStatus status);

    long countByPriority(IssuePriority priority);

    long countByCategory(IssueCategory category);

    @Query("SELECT c.category, COUNT(c) FROM CivicIssue c GROUP BY c.category")
    List<Object[]> countByCategoryGroup();

    @Query("SELECT c.status, COUNT(c) FROM CivicIssue c GROUP BY c.status")
    List<Object[]> countByStatusGroup();

    @Query("SELECT c.priority, COUNT(c) FROM CivicIssue c GROUP BY c.priority")
    List<Object[]> countByPriorityGroup();
}
