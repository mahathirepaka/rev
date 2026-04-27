package com.dietbalance.repository;

import com.dietbalance.model.Recommendation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RecommendationRepository extends JpaRepository<Recommendation, Long> {
    Optional<Recommendation> findByNutrientIgnoreCase(String nutrient);
}

