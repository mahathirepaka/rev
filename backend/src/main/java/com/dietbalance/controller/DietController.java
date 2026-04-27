package com.dietbalance.controller;

import com.dietbalance.dto.DietDtos.AnalysisResponse;
import com.dietbalance.dto.DietDtos.IntakeRequest;
import com.dietbalance.dto.DietDtos.IntakeResponse;
import com.dietbalance.model.DietEntry;
import com.dietbalance.repository.DietEntryRepository;
import com.dietbalance.repository.FoodItemRepository;
import com.dietbalance.service.AnalysisService;
import com.dietbalance.service.CurrentUserService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api")
public class DietController {
    private final DietEntryRepository dietEntryRepository;
    private final FoodItemRepository foodItemRepository;
    private final CurrentUserService currentUserService;
    private final AnalysisService analysisService;

    public DietController(DietEntryRepository dietEntryRepository, FoodItemRepository foodItemRepository, CurrentUserService currentUserService, AnalysisService analysisService) {
        this.dietEntryRepository = dietEntryRepository;
        this.foodItemRepository = foodItemRepository;
        this.currentUserService = currentUserService;
        this.analysisService = analysisService;
    }

    @PostMapping("/intake")
    public IntakeResponse addIntake(@Valid @RequestBody IntakeRequest request) {
        var food = foodItemRepository.findById(request.foodItemId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Food item not found"));
        DietEntry entry = new DietEntry();
        entry.setUser(currentUserService.getCurrentUser());
        entry.setFoodItem(food);
        entry.setServings(request.servings());
        entry.setEntryDate(request.entryDate());
        dietEntryRepository.save(entry);
        return new IntakeResponse(entry.getId(), food.getName(), entry.getServings(), entry.getEntryDate());
    }

    @GetMapping("/intake")
    public List<IntakeResponse> myIntake() {
        return dietEntryRepository.findByUserOrderByEntryDateDesc(currentUserService.getCurrentUser())
                .stream()
                .map(entry -> new IntakeResponse(entry.getId(), entry.getFoodItem().getName(), entry.getServings(), entry.getEntryDate()))
                .toList();
    }

    @GetMapping("/analysis")
    public AnalysisResponse analysis() {
        return analysisService.analyzeLastSevenDays(currentUserService.getCurrentUser());
    }
}

