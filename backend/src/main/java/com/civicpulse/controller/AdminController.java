package com.civicpulse.controller;

import com.civicpulse.dto.*;
import com.civicpulse.service.AnalyticsService;
import com.civicpulse.service.DuplicateDetectionService;
import com.civicpulse.service.IssueService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final IssueService issueService;
    private final AnalyticsService analyticsService;
    private final DuplicateDetectionService duplicateDetectionService;

    public AdminController(IssueService issueService, AnalyticsService analyticsService, DuplicateDetectionService duplicateDetectionService) {
        this.issueService = issueService;
        this.analyticsService = analyticsService;
        this.duplicateDetectionService = duplicateDetectionService;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<AnalyticsResponse> getDashboardStats() {
        return ResponseEntity.ok(analyticsService.getAnalytics());
    }

    @GetMapping("/issues")
    public ResponseEntity<List<IssueResponse>> getAllAdminIssues(Authentication authentication) {
        return ResponseEntity.ok(issueService.getAllIssues(authentication.getName()));
    }

    @PatchMapping("/issues/{id}/status")
    public ResponseEntity<IssueResponse> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusUpdateRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(issueService.updateStatus(id, request, authentication.getName()));
    }

    @PatchMapping("/issues/{id}/category")
    public ResponseEntity<IssueResponse> updateCategory(
            @PathVariable Long id,
            @Valid @RequestBody CategoryUpdateRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(issueService.updateCategory(id, request, authentication.getName()));
    }

    @PatchMapping("/issues/{id}/severity")
    public ResponseEntity<IssueResponse> updateSeverity(
            @PathVariable Long id,
            @Valid @RequestBody SeverityUpdateRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(issueService.updateSeverity(id, request, authentication.getName()));
    }

    @GetMapping("/duplicates")
    public ResponseEntity<List<DuplicateCandidateDto>> getDuplicates(
            @RequestParam(defaultValue = "150.0") double radiusMeters
    ) {
        return ResponseEntity.ok(duplicateDetectionService.findAllPotentialDuplicates(radiusMeters, issueService));
    }

    @PostMapping("/duplicates/{id}/confirm")
    public ResponseEntity<IssueResponse> confirmDuplicate(
            @PathVariable Long id,
            @RequestParam Long duplicateOfId,
            Authentication authentication
    ) {
        return ResponseEntity.ok(issueService.confirmDuplicate(id, duplicateOfId, authentication.getName()));
    }
}
