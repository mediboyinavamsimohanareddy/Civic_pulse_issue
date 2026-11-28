package com.civicpulse.service;

import com.civicpulse.enums.IssueCategory;
import com.civicpulse.enums.IssuePriority;
import com.civicpulse.util.ImpactScoreCalculator;
import org.springframework.stereotype.Service;

@Service
public class ImpactScoreService {

    public double getDefaultUrgency(IssueCategory category) {
        if (category == null) return 50.0;
        switch (category) {
            case WATER_LEAKAGE:
            case DRAINAGE:
                return 85.0;
            case POTHOLE:
            case ROAD_DAMAGE:
                return 75.0;
            case GARBAGE:
                return 65.0;
            case STREETLIGHT:
                return 60.0;
            default:
                return 50.0;
        }
    }

    public double calculateScore(double severity, double urgency, double publicImpact, double communityScore) {
        return ImpactScoreCalculator.calculateImpactScore(severity, urgency, publicImpact, communityScore);
    }

    public IssuePriority calculatePriority(double impactScore) {
        return ImpactScoreCalculator.determinePriority(impactScore);
    }
}
