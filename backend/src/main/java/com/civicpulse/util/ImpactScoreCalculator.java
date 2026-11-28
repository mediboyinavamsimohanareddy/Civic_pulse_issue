package com.civicpulse.util;

import com.civicpulse.enums.IssuePriority;

public class ImpactScoreCalculator {

    public static double calculateImpactScore(double severity, double urgency, double publicImpact, double communityScore) {
        // Formula: (0.35 * Severity) + (0.30 * Urgency) + (0.20 * Public Impact) + (0.15 * Community Score)
        double score = (0.35 * severity) + (0.30 * urgency) + (0.20 * publicImpact) + (0.15 * communityScore);
        return Math.round(Math.min(100.0, Math.max(0.0, score)) * 10.0) / 10.0;
    }

    public static IssuePriority determinePriority(double impactScore) {
        if (impactScore >= 80.0) {
            return IssuePriority.HIGH;
        } else if (impactScore >= 50.0) {
            return IssuePriority.MEDIUM;
        } else {
            return IssuePriority.LOW;
        }
    }
}
