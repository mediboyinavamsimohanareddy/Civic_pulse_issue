package com.civicpulse;

import com.civicpulse.entity.CivicIssue;
import com.civicpulse.entity.User;
import com.civicpulse.enums.IssueCategory;
import com.civicpulse.enums.IssuePriority;
import com.civicpulse.enums.IssueStatus;
import com.civicpulse.repository.CivicIssueRepository;
import com.civicpulse.repository.UserRepository;
import com.civicpulse.util.ImpactScoreCalculator;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.time.LocalDateTime;

@SpringBootApplication
public class CivicPulseApplication {

    public static void main(String[] args) {
        SpringApplication.run(CivicPulseApplication.class, args);
    }

    @Bean
    public CommandLineRunner seedDemoIssues(CivicIssueRepository issueRepository, UserRepository userRepository) {
        return args -> {
            if (issueRepository.count() == 0) {
                User demoUser = userRepository.findByEmail("citizen@civicpulse.org").orElse(null);
                if (demoUser == null) return;

                // Issue 1: Severe Pothole in Hyderabad
                CivicIssue issue1 = new CivicIssue();
                issue1.setUser(demoUser);
                issue1.setTitle("Severe Deep Pothole on Main Arterial Road");
                issue1.setDescription("Deep pothole causing sudden traffic braking and vehicle suspension damage near Hitec City subway entrance.");
                issue1.setCategory(IssueCategory.POTHOLE);
                issue1.setImageUrl("https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=800&q=80");
                issue1.setLatitude(17.4486);
                issue1.setLongitude(78.3742);
                issue1.setSeverityScore(85.0);
                issue1.setUrgencyScore(80.0);
                issue1.setPublicImpactScore(88.0);
                issue1.setCommunityScore(40.0);
                double score1 = ImpactScoreCalculator.calculateImpactScore(85, 80, 88, 40);
                issue1.setImpactScore(score1);
                issue1.setPriority(ImpactScoreCalculator.determinePriority(score1));
                issue1.setStatus(IssueStatus.REPORTED);
                issue1.setAiConfidence(95);
                issue1.setAiAnalysis("Gemini Vision AI detected 85cm road surface depression with exposed sub-base.");
                issueRepository.save(issue1);

                // Issue 2: Garbage Accumulation
                CivicIssue issue2 = new CivicIssue();
                issue2.setUser(demoUser);
                issue2.setTitle("Uncollected Garbage Pile Blocking Footpath");
                issue2.setDescription("Large waste pile overflowing from municipal bin causing odor and blocking pedestrian walkway near bus stand.");
                issue2.setCategory(IssueCategory.GARBAGE);
                issue2.setImageUrl("https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=800&q=80");
                issue2.setLatitude(17.4435);
                issue2.setLongitude(78.3820);
                issue2.setSeverityScore(70.0);
                issue2.setUrgencyScore(65.0);
                issue2.setPublicImpactScore(75.0);
                issue2.setCommunityScore(20.0);
                double score2 = ImpactScoreCalculator.calculateImpactScore(70, 65, 75, 20);
                issue2.setImpactScore(score2);
                issue2.setPriority(ImpactScoreCalculator.determinePriority(score2));
                issue2.setStatus(IssueStatus.UNDER_REVIEW);
                issue2.setAiConfidence(92);
                issue2.setAiAnalysis("AI Vision detected unsegregated solid waste accumulation.");
                issueRepository.save(issue2);

                // Issue 3: Water Pipe Leakage
                CivicIssue issue3 = new CivicIssue();
                issue3.setUser(demoUser);
                issue3.setTitle("Major Underground Pipeline Leakage");
                issue3.setDescription("Clean drinking water leaking continuously onto secondary road for 3 days.");
                issue3.setCategory(IssueCategory.WATER_LEAKAGE);
                issue3.setImageUrl("https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=800&q=80");
                issue3.setLatitude(17.4520);
                issue3.setLongitude(78.3680);
                issue3.setSeverityScore(90.0);
                issue3.setUrgencyScore(90.0);
                issue3.setPublicImpactScore(82.0);
                issue3.setCommunityScore(50.0);
                double score3 = ImpactScoreCalculator.calculateImpactScore(90, 90, 82, 50);
                issue3.setImpactScore(score3);
                issue3.setPriority(ImpactScoreCalculator.determinePriority(score3));
                issue3.setStatus(IssueStatus.IN_PROGRESS);
                issue3.setAiConfidence(91);
                issue3.setAiAnalysis("AI detected high pressure water discharge and localized pooling.");
                issueRepository.save(issue3);

                // Issue 4: Duplicate Pothole report nearby Issue 1
                CivicIssue issue4 = new CivicIssue();
                issue4.setUser(demoUser);
                issue4.setTitle("Big Pothole near Hitec City Station");
                issue4.setDescription("Dangerous road hole near metro pillar 24.");
                issue4.setCategory(IssueCategory.POTHOLE);
                issue4.setImageUrl("https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=800&q=80");
                issue4.setLatitude(17.4489);
                issue4.setLongitude(78.3745);
                issue4.setSeverityScore(80.0);
                issue4.setUrgencyScore(80.0);
                issue4.setPublicImpactScore(85.0);
                issue4.setCommunityScore(10.0);
                double score4 = ImpactScoreCalculator.calculateImpactScore(80, 80, 85, 10);
                issue4.setImpactScore(score4);
                issue4.setPriority(ImpactScoreCalculator.determinePriority(score4));
                issue4.setStatus(IssueStatus.REPORTED);
                issue4.setAiConfidence(93);
                issue4.setAiAnalysis("Gemini Vision AI detected road damage near metro pillar.");
                issueRepository.save(issue4);

                // Issue 5: Resolved Streetlight Issue
                CivicIssue issue5 = new CivicIssue();
                issue5.setUser(demoUser);
                issue5.setTitle("Dark Junction Due to Broken Streetlight");
                issue5.setDescription("Streetlight bulb and wiring burnt out causing safety risk for commuters.");
                issue5.setCategory(IssueCategory.STREETLIGHT);
                issue5.setImageUrl("https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=800&q=80");
                issue5.setLatitude(17.4410);
                issue5.setLongitude(78.3890);
                issue5.setSeverityScore(60.0);
                issue5.setUrgencyScore(60.0);
                issue5.setPublicImpactScore(65.0);
                issue5.setCommunityScore(30.0);
                double score5 = ImpactScoreCalculator.calculateImpactScore(60, 60, 65, 30);
                issue5.setImpactScore(score5);
                issue5.setPriority(ImpactScoreCalculator.determinePriority(score5));
                issue5.setStatus(IssueStatus.RESOLVED);
                issue5.setResolvedAt(LocalDateTime.now().minusDays(1));
                issue5.setAiConfidence(89);
                issue5.setAiAnalysis("AI detected unlit street pole fixture.");
                issueRepository.save(issue5);
            }
        };
    }
}
