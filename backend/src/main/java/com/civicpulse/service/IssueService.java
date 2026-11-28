package com.civicpulse.service;

import com.civicpulse.dto.*;
import com.civicpulse.entity.CivicIssue;
import com.civicpulse.entity.IssueUpdate;
import com.civicpulse.entity.IssueVote;
import com.civicpulse.entity.User;
import com.civicpulse.enums.IssueCategory;
import com.civicpulse.enums.IssuePriority;
import com.civicpulse.enums.IssueStatus;
import com.civicpulse.exception.ResourceNotFoundException;
import com.civicpulse.repository.CivicIssueRepository;
import com.civicpulse.repository.IssueUpdateRepository;
import com.civicpulse.repository.IssueVoteRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

import java.util.stream.Collectors;

@Service
public class IssueService {

    private final CivicIssueRepository issueRepository;
    private final IssueUpdateRepository updateRepository;
    private final IssueVoteRepository voteRepository;
    private final UserService userService;
    private final ImpactScoreService impactScoreService;
    private final NotificationService notificationService;

    public IssueService(CivicIssueRepository issueRepository, IssueUpdateRepository updateRepository,
                        IssueVoteRepository voteRepository, UserService userService,
                        ImpactScoreService impactScoreService, NotificationService notificationService) {
        this.issueRepository = issueRepository;
        this.updateRepository = updateRepository;
        this.voteRepository = voteRepository;
        this.userService = userService;
        this.impactScoreService = impactScoreService;
        this.notificationService = notificationService;
    }

    public IssueResponse createIssue(IssueRequest request, String userEmail) {
        User user = userService.getUserByEmail(userEmail);

        CivicIssue issue = new CivicIssue();
        issue.setUser(user);
        issue.setTitle(request.getTitle());
        issue.setDescription(request.getDescription());
        issue.setCategory(request.getCategory());
        issue.setImageUrl(request.getImageUrl());
        issue.setLatitude(request.getLatitude());
        issue.setLongitude(request.getLongitude());

        double severity = request.getSeverityScore() != null ? request.getSeverityScore() : 50.0;
        double urgency = request.getUrgencyScore() != null ? request.getUrgencyScore() : impactScoreService.getDefaultUrgency(request.getCategory());
        double publicImpact = request.getPublicImpactScore() != null ? request.getPublicImpactScore() : 50.0;
        double communityScore = 0.0;

        issue.setSeverityScore(severity);
        issue.setUrgencyScore(urgency);
        issue.setPublicImpactScore(publicImpact);
        issue.setCommunityScore(communityScore);

        double impactScore = impactScoreService.calculateScore(severity, urgency, publicImpact, communityScore);
        issue.setImpactScore(impactScore);
        issue.setPriority(impactScoreService.calculatePriority(impactScore));

        issue.setStatus(IssueStatus.REPORTED);
        issue.setAiConfidence(request.getAiConfidence());
        issue.setAiAnalysis(request.getAiAnalysis());

        CivicIssue saved = issueRepository.save(issue);
        return mapToResponse(saved, userEmail);
    }

    public List<IssueResponse> getAllIssues(String currentEmail) {
        return issueRepository.findAll().stream()
                .map(issue -> mapToResponse(issue, currentEmail))
                .collect(Collectors.toList());
    }

    public List<IssueResponse> getMyIssues(String userEmail) {
        User user = userService.getUserByEmail(userEmail);
        return issueRepository.findByUserIdOrderByCreatedAtDesc(user.getId()).stream()
                .map(issue -> mapToResponse(issue, userEmail))
                .collect(Collectors.toList());
    }

    public IssueResponse getIssueById(Long id, String currentEmail) {
        CivicIssue issue = issueRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found with ID: " + id));
        return mapToResponse(issue, currentEmail);
    }

    public IssueResponse voteIssue(Long issueId, String userEmail) {
        CivicIssue issue = issueRepository.findById(issueId)
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found with ID: " + issueId));

        User user = userService.getUserByEmail(userEmail);

        if (voteRepository.existsByIssueIdAndUserId(issueId, user.getId())) {
            throw new IllegalArgumentException("You have already supported this issue!");
        }

        IssueVote vote = new IssueVote(issue, user);
        voteRepository.save(vote);

        long count = voteRepository.countByIssueId(issueId);
        double normalizedCommunityScore = Math.min(100.0, count * 10.0);
        issue.setCommunityScore(normalizedCommunityScore);

        double newScore = impactScoreService.calculateScore(
                issue.getSeverityScore(), issue.getUrgencyScore(), issue.getPublicImpactScore(), normalizedCommunityScore);

        issue.setImpactScore(newScore);
        issue.setPriority(impactScoreService.calculatePriority(newScore));

        CivicIssue updated = issueRepository.save(issue);
        return mapToResponse(updated, userEmail);
    }

    public IssueResponse updateStatus(Long issueId, StatusUpdateRequest request, String adminEmail) {
        CivicIssue issue = issueRepository.findById(issueId)
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found with ID: " + issueId));

        User admin = userService.getUserByEmail(adminEmail);

        if (request.getStatus() == IssueStatus.REJECTED && (request.getRemarks() == null || request.getRemarks().trim().isEmpty())) {
            throw new IllegalArgumentException("Rejection reason is required when rejecting an issue.");
        }

        IssueStatus oldStatus = issue.getStatus();
        issue.setStatus(request.getStatus());

        if (request.getStatus() == IssueStatus.RESOLVED) {
            issue.setResolvedAt(LocalDateTime.now());
        }

        CivicIssue updated = issueRepository.save(issue);

        IssueUpdate auditUpdate = new IssueUpdate(
                updated,
                admin,
                oldStatus,
                request.getStatus(),
                request.getRemarks(),
                request.getResolutionImageUrl()
        );
        updateRepository.save(auditUpdate);

        // Notify Citizen Owner
        if (issue.getUser() != null) {
            String notifTitle = "Status Update: " + issue.getTitle();
            String notifMsg = String.format("Your report status changed to %s by administrator %s.", request.getStatus(), admin.getName());
            if (request.getRemarks() != null && !request.getRemarks().trim().isEmpty()) {
                notifMsg += " Remarks: " + request.getRemarks();
            }
            notificationService.createNotification(issue.getUser(), notifTitle, notifMsg);
        }

        return mapToResponse(updated, adminEmail);
    }

    public IssueResponse updateCategory(Long issueId, CategoryUpdateRequest request, String adminEmail) {
        CivicIssue issue = issueRepository.findById(issueId)
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found with ID: " + issueId));

        issue.setCategory(request.getCategory());
        issue.setUrgencyScore(impactScoreService.getDefaultUrgency(request.getCategory()));

        double newScore = impactScoreService.calculateScore(
                issue.getSeverityScore(), issue.getUrgencyScore(), issue.getPublicImpactScore(), issue.getCommunityScore());

        issue.setImpactScore(newScore);
        issue.setPriority(impactScoreService.calculatePriority(newScore));

        CivicIssue updated = issueRepository.save(issue);
        return mapToResponse(updated, adminEmail);
    }

    public IssueResponse updateSeverity(Long issueId, SeverityUpdateRequest request, String adminEmail) {
        CivicIssue issue = issueRepository.findById(issueId)
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found with ID: " + issueId));

        issue.setSeverityScore(request.getSeverityScore());

        double newScore = impactScoreService.calculateScore(
                request.getSeverityScore(), issue.getUrgencyScore(), issue.getPublicImpactScore(), issue.getCommunityScore());

        issue.setImpactScore(newScore);
        issue.setPriority(impactScoreService.calculatePriority(newScore));

        CivicIssue updated = issueRepository.save(issue);
        return mapToResponse(updated, adminEmail);
    }

    public IssueResponse confirmDuplicate(Long issueId, Long duplicateOfId, String adminEmail) {
        CivicIssue issue = issueRepository.findById(issueId)
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found with ID: " + issueId));

        issue.setDuplicateOfId(duplicateOfId);
        CivicIssue updated = issueRepository.save(issue);
        return mapToResponse(updated, adminEmail);
    }

    public IssueResponse mapToResponse(CivicIssue issue, String currentEmail) {
        IssueResponse response = new IssueResponse();
        response.setId(issue.getId());

        User owner = issue.getUser();
        response.setUser(new UserDto(owner.getId(), owner.getName(), owner.getEmail(), owner.getRole()));

        response.setTitle(issue.getTitle());
        response.setDescription(issue.getDescription());
        response.setCategory(issue.getCategory());
        response.setImageUrl(issue.getImageUrl());
        response.setLatitude(issue.getLatitude());
        response.setLongitude(issue.getLongitude());

        response.setSeverityScore(issue.getSeverityScore());
        response.setUrgencyScore(issue.getUrgencyScore());
        response.setPublicImpactScore(issue.getPublicImpactScore());
        response.setCommunityScore(issue.getCommunityScore());
        response.setImpactScore(issue.getImpactScore());
        response.setPriority(issue.getPriority());
        response.setStatus(issue.getStatus());
        response.setDuplicateOfId(issue.getDuplicateOfId());
        response.setAiConfidence(issue.getAiConfidence());
        response.setAiAnalysis(issue.getAiAnalysis());

        long votes = voteRepository.countByIssueId(issue.getId());
        response.setVoteCount(votes);

        if (currentEmail != null && !currentEmail.isEmpty()) {
            User currentUser = userService.getUserByEmail(currentEmail);
            response.setVotedByCurrentUser(voteRepository.existsByIssueIdAndUserId(issue.getId(), currentUser.getId()));
        } else {
            response.setVotedByCurrentUser(false);
        }

        response.setCreatedAt(issue.getCreatedAt());
        response.setUpdatedAt(issue.getUpdatedAt());
        response.setResolvedAt(issue.getResolvedAt());

        List<IssueUpdateResponse> updates = updateRepository.findByIssueIdOrderByCreatedAtAsc(issue.getId()).stream()
                .map(up -> {
                    IssueUpdateResponse ur = new IssueUpdateResponse();
                    ur.setId(up.getId());
                    ur.setAdminName(up.getAdmin().getName());
                    ur.setOldStatus(up.getOldStatus());
                    ur.setNewStatus(up.getNewStatus());
                    ur.setRemarks(up.getRemarks());
                    ur.setResolutionImageUrl(up.getResolutionImageUrl());
                    ur.setCreatedAt(up.getCreatedAt());
                    return ur;
                }).collect(Collectors.toList());

        response.setUpdates(updates);

        return response;
    }
}
