package com.civicpulse.service;

import com.civicpulse.dto.AnalyticsResponse;
import com.civicpulse.entity.CivicIssue;
import com.civicpulse.enums.IssueCategory;
import com.civicpulse.enums.IssuePriority;
import com.civicpulse.enums.IssueStatus;
import com.civicpulse.repository.CivicIssueRepository;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AnalyticsService {

    private final CivicIssueRepository issueRepository;

    public AnalyticsService(CivicIssueRepository issueRepository) {
        this.issueRepository = issueRepository;
    }

    public AnalyticsResponse getAnalytics() {
        AnalyticsResponse resp = new AnalyticsResponse();

        long total = issueRepository.count();
        resp.setTotalIssues(total);

        long pending = issueRepository.countByStatus(IssueStatus.REPORTED);
        long underReview = issueRepository.countByStatus(IssueStatus.UNDER_REVIEW);
        long inProgress = issueRepository.countByStatus(IssueStatus.IN_PROGRESS);
        long resolved = issueRepository.countByStatus(IssueStatus.RESOLVED);
        long rejected = issueRepository.countByStatus(IssueStatus.REJECTED);

        resp.setPendingIssues(pending);
        resp.setUnderReviewIssues(underReview);
        resp.setInProgressIssues(inProgress);
        resp.setResolvedIssues(resolved);
        resp.setRejectedIssues(rejected);

        resp.setHighPriorityIssues(issueRepository.countByPriority(IssuePriority.HIGH));
        resp.setMediumPriorityIssues(issueRepository.countByPriority(IssuePriority.MEDIUM));
        resp.setLowPriorityIssues(issueRepository.countByPriority(IssuePriority.LOW));

        double resPct = total > 0 ? (double) resolved / total * 100.0 : 0.0;
        resp.setResolutionPercentage(Math.round(resPct * 10.0) / 10.0);

        List<CivicIssue> resolvedList = issueRepository.findAll().stream()
                .filter(i -> i.getStatus() == IssueStatus.RESOLVED && i.getResolvedAt() != null)
        .toList();

        if (!resolvedList.isEmpty()) {
            double totalDays = 0;
            for (CivicIssue issue : resolvedList) {
                Duration duration = Duration.between(issue.getCreatedAt(), issue.getResolvedAt());
                totalDays += duration.toHours() / 24.0;
            }
            resp.setAvgResolutionTimeDays(Math.round((totalDays / resolvedList.size()) * 10.0) / 10.0);
        } else {
            resp.setAvgResolutionTimeDays(0.0);
        }

        Map<String, Long> categoryMap = new HashMap<>();
        for (IssueCategory cat : IssueCategory.values()) {
            categoryMap.put(cat.name(), issueRepository.countByCategory(cat));
        }
        resp.setCategoryDistribution(categoryMap);

        Map<String, Long> statusMap = new HashMap<>();
        statusMap.put("REPORTED", pending);
        statusMap.put("UNDER_REVIEW", underReview);
        statusMap.put("IN_PROGRESS", inProgress);
        statusMap.put("RESOLVED", resolved);
        statusMap.put("REJECTED", rejected);
        resp.setStatusDistribution(statusMap);

        Map<String, Long> priorityMap = new HashMap<>();
        priorityMap.put("HIGH", resp.getHighPriorityIssues());
        priorityMap.put("MEDIUM", resp.getMediumPriorityIssues());
        priorityMap.put("LOW", resp.getLowPriorityIssues());
        resp.setPriorityDistribution(priorityMap);

        return resp;
    }
}
