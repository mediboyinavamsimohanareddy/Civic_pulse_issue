package com.civicpulse.dto;

import com.civicpulse.enums.IssueStatus;
import java.time.LocalDateTime;

public class IssueUpdateResponse {
    private Long id;
    private String adminName;
    private IssueStatus oldStatus;
    private IssueStatus newStatus;
    private String remarks;
    private String resolutionImageUrl;
    private LocalDateTime createdAt;

    public IssueUpdateResponse() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getAdminName() { return adminName; }
    public void setAdminName(String adminName) { this.adminName = adminName; }

    public IssueStatus getOldStatus() { return oldStatus; }
    public void setOldStatus(IssueStatus oldStatus) { this.oldStatus = oldStatus; }

    public IssueStatus getNewStatus() { return newStatus; }
    public void setNewStatus(IssueStatus newStatus) { this.newStatus = newStatus; }

    public String getRemarks() { return remarks; }
    public void setRemarks(String remarks) { this.remarks = remarks; }

    public String getResolutionImageUrl() { return resolutionImageUrl; }
    public void setResolutionImageUrl(String resolutionImageUrl) { this.resolutionImageUrl = resolutionImageUrl; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
