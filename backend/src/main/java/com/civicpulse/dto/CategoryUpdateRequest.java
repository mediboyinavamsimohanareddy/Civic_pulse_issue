package com.civicpulse.dto;

import com.civicpulse.enums.IssueCategory;
import jakarta.validation.constraints.NotNull;

public class CategoryUpdateRequest {
    @NotNull(message = "Category is required")
    private IssueCategory category;

    public CategoryUpdateRequest() {}

    public IssueCategory getCategory() { return category; }
    public void setCategory(IssueCategory category) { this.category = category; }
}
