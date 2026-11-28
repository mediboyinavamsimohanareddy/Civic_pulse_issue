package com.civicpulse.service;

import com.civicpulse.dto.DuplicateCandidateDto;
import com.civicpulse.dto.IssueResponse;
import com.civicpulse.entity.CivicIssue;
import com.civicpulse.enums.IssueCategory;
import com.civicpulse.enums.IssueStatus;
import com.civicpulse.repository.CivicIssueRepository;
import com.civicpulse.util.GeoDistanceCalculator;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class DuplicateDetectionService {

    private final CivicIssueRepository issueRepository;

    public DuplicateDetectionService(CivicIssueRepository issueRepository) {
        this.issueRepository = issueRepository;
    }

    public List<DuplicateCandidateDto> findPotentialDuplicates(CivicIssue issue, double radiusMeters, IssueService issueService) {
        List<CivicIssue> existing = issueRepository.findByCategoryAndStatusNot(issue.getCategory(), IssueStatus.RESOLVED);
        List<DuplicateCandidateDto> duplicates = new ArrayList<>();

        for (CivicIssue candidate : existing) {
            if (candidate.getId().equals(issue.getId())) {
                continue;
            }

            double distance = GeoDistanceCalculator.calculateDistanceMeters(
                    issue.getLatitude(), issue.getLongitude(),
                    candidate.getLatitude(), candidate.getLongitude()
            );

            if (distance <= radiusMeters) {
                String matchReason = String.format("Matching category (%s) and close proximity (%.1f meters away)",
                        issue.getCategory(), distance);
                IssueResponse origResp = issueService.mapToResponse(issue, null);
                IssueResponse candResp = issueService.mapToResponse(candidate, null);
                duplicates.add(new DuplicateCandidateDto(origResp, candResp, Math.round(distance * 10.0) / 10.0, matchReason));
            }
        }
        return duplicates;
    }

    public List<DuplicateCandidateDto> findAllPotentialDuplicates(double radiusMeters, IssueService issueService) {
        List<CivicIssue> allUnresolved = issueRepository.findByStatusNot(IssueStatus.RESOLVED);
        List<DuplicateCandidateDto> duplicates = new ArrayList<>();

        for (int i = 0; i < allUnresolved.size(); i++) {
            for (int j = i + 1; j < allUnresolved.size(); j++) {
                CivicIssue issue1 = allUnresolved.get(i);
                CivicIssue issue2 = allUnresolved.get(j);

                if (issue1.getCategory() == issue2.getCategory()) {
                    double distance = GeoDistanceCalculator.calculateDistanceMeters(
                            issue1.getLatitude(), issue1.getLongitude(),
                            issue2.getLatitude(), issue2.getLongitude()
                    );

                    if (distance <= radiusMeters) {
                        String matchReason = String.format("Same category (%s) within %.1f meters", issue1.getCategory(), distance);
                        IssueResponse resp1 = issueService.mapToResponse(issue1, null);
                        IssueResponse resp2 = issueService.mapToResponse(issue2, null);
                        duplicates.add(new DuplicateCandidateDto(resp1, resp2, Math.round(distance * 10.0) / 10.0, matchReason));
                    }
                }
            }
        }
        return duplicates;
    }
}
