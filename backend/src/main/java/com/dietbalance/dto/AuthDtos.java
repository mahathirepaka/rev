package com.dietbalance.dto;

import com.dietbalance.model.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public class AuthDtos {
    public record RegisterRequest(
            @NotBlank String name,
            @Email String email,
            @NotBlank String password,
            @Min(1) int age,
            @NotBlank String gender
    ) {
    }

    public record LoginRequest(@Email String email, @NotBlank String password) {
    }

    public record AuthResponse(String token, Long id, String name, String email, int age, String gender, Role role) {
    }
}

