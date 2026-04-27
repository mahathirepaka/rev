package com.dietbalance.controller;

import com.dietbalance.dto.AdminDtos.UserSummary;
import com.dietbalance.model.FoodItem;
import com.dietbalance.model.Recommendation;
import com.dietbalance.repository.FoodItemRepository;
import com.dietbalance.repository.RecommendationRepository;
import com.dietbalance.repository.UserRepository;
import com.dietbalance.service.AnalysisService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {
    private final UserRepository userRepository;
    private final FoodItemRepository foodItemRepository;
    private final RecommendationRepository recommendationRepository;
    private final AnalysisService analysisService;

    public AdminController(UserRepository userRepository, FoodItemRepository foodItemRepository, RecommendationRepository recommendationRepository, AnalysisService analysisService) {
        this.userRepository = userRepository;
        this.foodItemRepository = foodItemRepository;
        this.recommendationRepository = recommendationRepository;
        this.analysisService = analysisService;
    }

    @GetMapping("/users")
    public List<UserSummary> users() {
        return userRepository.findAll().stream()
                .map(user -> new UserSummary(
                        user.getId(),
                        user.getName(),
                        user.getEmail(),
                        user.getAge(),
                        user.getGender(),
                        user.getRole(),
                        analysisService.analyzeLastSevenDays(user).totals()
                ))
                .toList();
    }

    @GetMapping("/foods")
    public List<FoodItem> foods() {
        return foodItemRepository.findAll();
    }

    @PostMapping("/foods")
    public FoodItem createFood(@Valid @RequestBody FoodItem foodItem) {
        foodItem.setId(null);
        return foodItemRepository.save(foodItem);
    }

    @PutMapping("/foods/{id}")
    public FoodItem updateFood(@PathVariable Long id, @Valid @RequestBody FoodItem request) {
        FoodItem food = foodItemRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Food item not found"));
        food.setName(request.getName());
        food.setCalories(request.getCalories());
        food.setProtein(request.getProtein());
        food.setIron(request.getIron());
        food.setCalcium(request.getCalcium());
        food.setVitaminA(request.getVitaminA());
        food.setVitaminC(request.getVitaminC());
        return foodItemRepository.save(food);
    }

    @DeleteMapping("/foods/{id}")
    public void deleteFood(@PathVariable Long id) {
        foodItemRepository.deleteById(id);
    }

    @GetMapping("/recommendations")
    public List<Recommendation> recommendations() {
        return recommendationRepository.findAll();
    }

    @PostMapping("/recommendations")
    public Recommendation createRecommendation(@Valid @RequestBody Recommendation recommendation) {
        recommendation.setId(null);
        return recommendationRepository.save(recommendation);
    }

    @PutMapping("/recommendations/{id}")
    public Recommendation updateRecommendation(@PathVariable Long id, @Valid @RequestBody Recommendation request) {
        Recommendation recommendation = recommendationRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Recommendation not found"));
        recommendation.setNutrient(request.getNutrient());
        recommendation.setMessage(request.getMessage());
        recommendation.setSeverity(request.getSeverity());
        return recommendationRepository.save(recommendation);
    }

    @DeleteMapping("/recommendations/{id}")
    public void deleteRecommendation(@PathVariable Long id) {
        recommendationRepository.deleteById(id);
    }
}

