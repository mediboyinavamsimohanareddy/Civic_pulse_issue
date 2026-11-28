package com.civicpulse.controller;

import com.civicpulse.service.ImageStorageService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/upload")
public class FileUploadController {

    private final ImageStorageService imageStorageService;

    public FileUploadController(ImageStorageService imageStorageService) {
        this.imageStorageService = imageStorageService;
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> uploadFile(@RequestParam("file") MultipartFile file) {
        String url = imageStorageService.storeImage(file);
        Map<String, String> response = new HashMap<>();
        response.put("imageUrl", url);
        return ResponseEntity.ok(response);
    }
}
