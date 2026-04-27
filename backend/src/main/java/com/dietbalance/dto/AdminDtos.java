package com.dietbalance.dto;

import com.dietbalance.model.Role;

import java.util.Map;

public class AdminDtos {
    public record UserSummary(Long id, String name, String email, int age, String gender, Role role, Map<String, Double> sevenDayTotals) {
    }
}

