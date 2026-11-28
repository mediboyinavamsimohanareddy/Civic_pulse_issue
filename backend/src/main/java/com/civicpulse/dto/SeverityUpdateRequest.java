package com.civicpulse.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public class SeverityUpdateRequest {
    @NotNull(message = "Severity score is required")
    @Min(0)
    @Max(100)
    private Double severityScore;

    public SeverityUpdateRequest() {}

    public Double getSeverityScore() { return severityScore; }
    public void setSeverityScore(Double severityScore) { this.severityScore = severityScore; }
}
