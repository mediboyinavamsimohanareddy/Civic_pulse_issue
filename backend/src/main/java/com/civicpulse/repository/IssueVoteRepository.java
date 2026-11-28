package com.civicpulse.repository;

import com.civicpulse.entity.IssueVote;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface IssueVoteRepository extends JpaRepository<IssueVote, Long> {
    Boolean existsByIssueIdAndUserId(Long issueId, Long userId);
    Optional<IssueVote> findByIssueIdAndUserId(Long issueId, Long userId);
    long countByIssueId(Long issueId);
}
