package com.dietbalance.controller;

import com.dietbalance.dto.AuthDtos.AuthResponse;
import com.dietbalance.security.JwtService;
import com.dietbalance.service.CurrentUserService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class UserController {
    private final CurrentUserService currentUserService;
    private final JwtService jwtService;

    public UserController(CurrentUserService currentUserService, JwtService jwtService) {
        this.currentUserService = currentUserService;
        this.jwtService = jwtService;
    }

    @GetMapping("/me")
    public AuthResponse me() {
        var user = currentUserService.getCurrentUser();
        return new AuthResponse(jwtService.generateToken(user), user.getId(), user.getName(), user.getEmail(), user.getAge(), user.getGender(), user.getRole());
    }
}

