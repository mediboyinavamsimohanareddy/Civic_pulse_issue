package com.civicpulse.dto;

public class DuplicateCandidateDto {
    private IssueResponse originalIssue;
    private IssueResponse candidateIssue;
    private Double distanceMeters;
    private String matchReason;

    public DuplicateCandidateDto() {}

    public DuplicateCandidateDto(IssueResponse originalIssue, IssueResponse candidateIssue, Double distanceMeters, String matchReason) {
        this.originalIssue = originalIssue;
        this.candidateIssue = candidateIssue;
        this.distanceMeters = distanceMeters;
        this.matchReason = matchReason;
    }

    public IssueResponse getOriginalIssue() { return originalIssue; }
    public void setOriginalIssue(IssueResponse originalIssue) { this.originalIssue = originalIssue; }

    public IssueResponse getCandidateIssue() { return candidateIssue; }
    public void setCandidateIssue(IssueResponse candidateIssue) { this.candidateIssue = candidateIssue; }

    public Double getDistanceMeters() { return distanceMeters; }
    public void setDistanceMeters(Double distanceMeters) { this.distanceMeters = distanceMeters; }

    public String getMatchReason() { return matchReason; }
    public void setMatchReason(String matchReason) { this.matchReason = matchReason; }
}
