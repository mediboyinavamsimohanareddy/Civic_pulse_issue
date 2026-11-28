package com.civicpulse.controller;

import com.civicpulse.dto.AIAnalysisResponse;
import com.civicpulse.service.AIAnalysisService;
import com.civicpulse.service.ImageStorageService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class AIController {

    private final AIAnalysisService aiAnalysisService;
    private final ImageStorageService imageStorageService;

    public AIController(AIAnalysisService aiAnalysisService, ImageStorageService imageStorageService) {
        this.aiAnalysisService = aiAnalysisService;
        this.imageStorageService = imageStorageService;
    }

    @PostMapping("/analyze")
    public ResponseEntity<Map<String, Object>> analyzeImage(
            @RequestParam(value = "file", required = false) MultipartFile file,
            @RequestParam(value = "imageUrl", required = false) String imageUrl,
            @RequestParam(value = "hint", required = false) String hint
    ) {
        String finalImageUrl = imageUrl;
        String fileName = hint;

        if (file != null && !file.isEmpty()) {
            finalImageUrl = imageStorageService.storeImage(file);
            fileName = file.getOriginalFilename();
        }

        AIAnalysisResponse analysis = aiAnalysisService.analyzeImage(fileName, hint);

        Map<String, Object> result = new HashMap<>();
        result.put("imageUrl", finalImageUrl);
        result.put("analysis", analysis);

        return ResponseEntity.ok(result);
    }
}
