package com.civicpulse.dto;

import java.util.Map;

public class AnalyticsResponse {
    private long totalIssues;
    private long pendingIssues;
    private long underReviewIssues;
    private long inProgressIssues;
    private long resolvedIssues;
    private long rejectedIssues;
    private long highPriorityIssues;
    private long mediumPriorityIssues;
    private long lowPriorityIssues;
    private double resolutionPercentage;
    private double avgResolutionTimeDays;
    private Map<String, Long> categoryDistribution;
    private Map<String, Long> statusDistribution;
    private Map<String, Long> priorityDistribution;

    public AnalyticsResponse() {}

    // Getters and Setters
    public long getTotalIssues() { return totalIssues; }
    public void setTotalIssues(long totalIssues) { this.totalIssues = totalIssues; }

    public long getPendingIssues() { return pendingIssues; }
    public void setPendingIssues(long pendingIssues) { this.pendingIssues = pendingIssues; }

    public long getUnderReviewIssues() { return underReviewIssues; }
    public void setUnderReviewIssues(long underReviewIssues) { this.underReviewIssues = underReviewIssues; }

    public long getInProgressIssues() { return inProgressIssues; }
    public void setInProgressIssues(long inProgressIssues) { this.inProgressIssues = inProgressIssues; }

    public long getResolvedIssues() { return resolvedIssues; }
    public void setResolvedIssues(long resolvedIssues) { this.resolvedIssues = resolvedIssues; }

    public long getRejectedIssues() { return rejectedIssues; }
    public void setRejectedIssues(long rejectedIssues) { this.rejectedIssues = rejectedIssues; }

    public long getHighPriorityIssues() { return highPriorityIssues; }
    public void setHighPriorityIssues(long highPriorityIssues) { this.highPriorityIssues = highPriorityIssues; }

    public long getMediumPriorityIssues() { return mediumPriorityIssues; }
    public void setMediumPriorityIssues(long mediumPriorityIssues) { this.mediumPriorityIssues = mediumPriorityIssues; }

    public long getLowPriorityIssues() { return lowPriorityIssues; }
    public void setLowPriorityIssues(long lowPriorityIssues) { this.lowPriorityIssues = lowPriorityIssues; }

    public double getResolutionPercentage() { return resolutionPercentage; }
    public void setResolutionPercentage(double resolutionPercentage) { this.resolutionPercentage = resolutionPercentage; }

    public double getAvgResolutionTimeDays() { return avgResolutionTimeDays; }
    public void setAvgResolutionTimeDays(double avgResolutionTimeDays) { this.avgResolutionTimeDays = avgResolutionTimeDays; }

    public Map<String, Long> getCategoryDistribution() { return categoryDistribution; }
    public void setCategoryDistribution(Map<String, Long> categoryDistribution) { this.categoryDistribution = categoryDistribution; }

    public Map<String, Long> getStatusDistribution() { return statusDistribution; }
    public void setStatusDistribution(Map<String, Long> statusDistribution) { this.statusDistribution = statusDistribution; }

    public Map<String, Long> getPriorityDistribution() { return priorityDistribution; }
    public void setPriorityDistribution(Map<String, Long> priorityDistribution) { this.priorityDistribution = priorityDistribution; }
}
