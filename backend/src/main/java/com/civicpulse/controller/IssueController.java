package com.civicpulse.controller;

import com.civicpulse.dto.IssueRequest;
import com.civicpulse.dto.IssueResponse;
import com.civicpulse.service.IssueService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/issues")
public class IssueController {

    private final IssueService issueService;

    public IssueController(IssueService issueService) {
        this.issueService = issueService;
    }

    @PostMapping
    public ResponseEntity<IssueResponse> createIssue(@Valid @RequestBody IssueRequest request, Authentication authentication) {
        return ResponseEntity.ok(issueService.createIssue(request, authentication.getName()));
    }

    @GetMapping
    public ResponseEntity<List<IssueResponse>> getAllIssues(Authentication authentication) {
        String userEmail = authentication != null ? authentication.getName() : null;
        return ResponseEntity.ok(issueService.getAllIssues(userEmail));
    }

    @GetMapping("/my")
    public ResponseEntity<List<IssueResponse>> getMyIssues(Authentication authentication) {
        return ResponseEntity.ok(issueService.getMyIssues(authentication.getName()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<IssueResponse> getIssueById(@PathVariable Long id, Authentication authentication) {
        String userEmail = authentication != null ? authentication.getName() : null;
        return ResponseEntity.ok(issueService.getIssueById(id, userEmail));
    }

    @PostMapping("/{id}/vote")
    public ResponseEntity<IssueResponse> voteIssue(@PathVariable Long id, Authentication authentication) {
        return ResponseEntity.ok(issueService.voteIssue(id, authentication.getName()));
    }
}
