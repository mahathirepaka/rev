package com.dietbalance.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

public class DietDtos {
    public record IntakeRequest(@NotNull Long foodItemId, @Positive double servings, @NotNull LocalDate entryDate) {
    }

    public record IntakeResponse(Long id, String foodName, double servings, LocalDate entryDate) {
    }

    public record DeficitResponse(String nutrient, double consumed, double recommended, double percent, String message, String severity) {
    }

    public record AnalysisResponse(Map<String, Double> totals, Map<String, Double> recommended, List<DeficitResponse> deficits) {
    }
}

