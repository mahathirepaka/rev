package com.dietbalance.service;

import com.dietbalance.dto.DietDtos.AnalysisResponse;
import com.dietbalance.dto.DietDtos.DeficitResponse;
import com.dietbalance.model.AppUser;
import com.dietbalance.model.DietEntry;
import com.dietbalance.model.FoodItem;
import com.dietbalance.repository.DietEntryRepository;
import com.dietbalance.repository.RecommendationRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class AnalysisService {
    private final DietEntryRepository dietEntryRepository;
    private final RecommendationRepository recommendationRepository;

    public AnalysisService(DietEntryRepository dietEntryRepository, RecommendationRepository recommendationRepository) {
        this.dietEntryRepository = dietEntryRepository;
        this.recommendationRepository = recommendationRepository;
    }

    public AnalysisResponse analyzeLastSevenDays(AppUser user) {
        LocalDate end = LocalDate.now();
        LocalDate start = end.minusDays(6);
        List<DietEntry> entries = dietEntryRepository.findByUserAndEntryDateBetween(user, start, end);

        Map<String, Double> totals = emptyNutrientMap();
        for (DietEntry entry : entries) {
            FoodItem food = entry.getFoodItem();
            double s = entry.getServings();
            totals.compute("calories", (k, v) -> v + food.getCalories() * s);
            totals.compute("protein", (k, v) -> v + food.getProtein() * s);
            totals.compute("iron", (k, v) -> v + food.getIron() * s);
            totals.compute("calcium", (k, v) -> v + food.getCalcium() * s);
            totals.compute("vitaminA", (k, v) -> v + food.getVitaminA() * s);
            totals.compute("vitaminC", (k, v) -> v + food.getVitaminC() * s);
        }

        Map<String, Double> recommended = recommendedForSevenDays(user);
        List<DeficitResponse> deficits = new ArrayList<>();
        recommended.forEach((nutrient, target) -> {
            double consumed = totals.getOrDefault(nutrient, 0.0);
            double percent = target == 0 ? 100 : Math.round((consumed / target) * 1000.0) / 10.0;
            if (consumed < target * 0.8) {
                var rec = recommendationRepository.findByNutrientIgnoreCase(nutrient);
                deficits.add(new DeficitResponse(
                        nutrient,
                        round(consumed),
                        round(target),
                        percent,
                        rec.map(r -> r.getMessage()).orElse(defaultMessage(nutrient)),
                        consumed < target * 0.5 ? "high" : "medium"
                ));
            }
        });

        totals.replaceAll((k, v) -> round(v));
        recommended.replaceAll((k, v) -> round(v));
        return new AnalysisResponse(totals, recommended, deficits);
    }

    private Map<String, Double> recommendedForSevenDays(AppUser user) {
        double ageFactor = user.getAge() < 9 ? 0.75 : user.getAge() < 14 ? 0.9 : 1.0;
        Map<String, Double> daily = new LinkedHashMap<>();
        daily.put("calories", 2000.0 * ageFactor);
        daily.put("protein", 46.0 * ageFactor);
        daily.put("iron", user.getGender().equalsIgnoreCase("female") && user.getAge() >= 14 ? 15.0 : 10.0);
        daily.put("calcium", 1300.0);
        daily.put("vitaminA", 700.0 * ageFactor);
        daily.put("vitaminC", 65.0 * ageFactor);

        daily.replaceAll((k, v) -> v * 7);
        return daily;
    }

    private Map<String, Double> emptyNutrientMap() {
        Map<String, Double> map = new LinkedHashMap<>();
        map.put("calories", 0.0);
        map.put("protein", 0.0);
        map.put("iron", 0.0);
        map.put("calcium", 0.0);
        map.put("vitaminA", 0.0);
        map.put("vitaminC", 0.0);
        return map;
    }

    private String defaultMessage(String nutrient) {
        return "Increase foods rich in " + nutrient + " and consult a qualified health professional if symptoms continue.";
    }

    private double round(double value) {
        return Math.round(value * 10.0) / 10.0;
    }
}

