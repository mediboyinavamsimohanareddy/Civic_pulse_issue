package com.civicpulse.dto;

import com.civicpulse.enums.IssueCategory;
import com.civicpulse.enums.IssuePriority;
import com.civicpulse.enums.IssueStatus;
import java.time.LocalDateTime;
import java.util.List;

public class IssueResponse {
    private Long id;
    private UserDto user;
    private String title;
    private String description;
    private IssueCategory category;
    private String imageUrl;
    private Double latitude;
    private Double longitude;
    private Double severityScore;
    private Double urgencyScore;
    private Double publicImpactScore;
    private Double communityScore;
    private Double impactScore;
    private IssuePriority priority;
    private IssueStatus status;
    private Long duplicateOfId;
    private Integer aiConfidence;
    private String aiAnalysis;
    private long voteCount;
    private boolean votedByCurrentUser;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime resolvedAt;
    private List<IssueUpdateResponse> updates;

    public IssueResponse() {}

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public UserDto getUser() { return user; }
    public void setUser(UserDto user) { this.user = user; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public IssueCategory getCategory() { return category; }
    public void setCategory(IssueCategory category) { this.category = category; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public Double getLatitude() { return latitude; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }

    public Double getLongitude() { return longitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }

    public Double getSeverityScore() { return severityScore; }
    public void setSeverityScore(Double severityScore) { this.severityScore = severityScore; }

    public Double getUrgencyScore() { return urgencyScore; }
    public void setUrgencyScore(Double urgencyScore) { this.urgencyScore = urgencyScore; }

    public Double getPublicImpactScore() { return publicImpactScore; }
    public void setPublicImpactScore(Double publicImpactScore) { this.publicImpactScore = publicImpactScore; }

    public Double getCommunityScore() { return communityScore; }
    public void setCommunityScore(Double communityScore) { this.communityScore = communityScore; }

    public Double getImpactScore() { return impactScore; }
    public void setImpactScore(Double impactScore) { this.impactScore = impactScore; }

    public IssuePriority getPriority() { return priority; }
    public void setPriority(IssuePriority priority) { this.priority = priority; }

    public IssueStatus getStatus() { return status; }
    public void setStatus(IssueStatus status) { this.status = status; }

    public Long getDuplicateOfId() { return duplicateOfId; }
    public void setDuplicateOfId(Long duplicateOfId) { this.duplicateOfId = duplicateOfId; }

    public Integer getAiConfidence() { return aiConfidence; }
    public void setAiConfidence(Integer aiConfidence) { this.aiConfidence = aiConfidence; }

    public String getAiAnalysis() { return aiAnalysis; }
    public void setAiAnalysis(String aiAnalysis) { this.aiAnalysis = aiAnalysis; }

    public long getVoteCount() { return voteCount; }
    public void setVoteCount(long voteCount) { this.voteCount = voteCount; }

    public boolean isVotedByCurrentUser() { return votedByCurrentUser; }
    public void setVotedByCurrentUser(boolean votedByCurrentUser) { this.votedByCurrentUser = votedByCurrentUser; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public LocalDateTime getResolvedAt() { return resolvedAt; }
    public void setResolvedAt(LocalDateTime resolvedAt) { this.resolvedAt = resolvedAt; }

    public List<IssueUpdateResponse> getUpdates() { return updates; }
    public void setUpdates(List<IssueUpdateResponse> updates) { this.updates = updates; }
}
