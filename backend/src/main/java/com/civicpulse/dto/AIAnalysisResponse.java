package com.civicpulse.dto;

import com.civicpulse.enums.IssueCategory;

public class AIAnalysisResponse {
    private IssueCategory category;
    private String description;
    private Integer severity;
    private Integer confidence;
    private String reason;

    public AIAnalysisResponse() {}

    public AIAnalysisResponse(IssueCategory category, String description, Integer severity, Integer confidence, String reason) {
        this.category = category;
        this.description = description;
        this.severity = severity;
        this.confidence = confidence;
        this.reason = reason;
    }

    public IssueCategory getCategory() { return category; }
    public void setCategory(IssueCategory category) { this.category = category; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Integer getSeverity() { return severity; }
    public void setSeverity(Integer severity) { this.severity = severity; }

    public Integer getConfidence() { return confidence; }
    public void setConfidence(Integer confidence) { this.confidence = confidence; }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }
}
