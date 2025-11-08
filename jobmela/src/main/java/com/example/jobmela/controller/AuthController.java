package com.example.jobmela.controller;

import com.example.jobmela.dto.ApiResponse;
import com.example.jobmela.dto.AuthRequest;
import com.example.jobmela.dto.AuthResponse;
import com.example.jobmela.dto.RegisterRequest;
import com.example.jobmela.entity.User;
import com.example.jobmela.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest request) {
        try {
            User user = new User();
            user.setFullName(request.getFullName());
            user.setEmail(request.getEmail());
            user.setPassword(request.getPassword());
            user.setMobileNumber(request.getMobileNumber());

            String token = authService.register(user);
            AuthResponse authResponse = new AuthResponse(token, "User registered successfully",
                    user.getEmail(), user.getFullName());

            return ResponseEntity.ok(ApiResponse.success("Registration successful", authResponse));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody AuthRequest request) {
        try {
            String token = authService.login(request.getEmail(), request.getPassword());

            // In a real app, you might want to fetch user details
            AuthResponse authResponse = new AuthResponse(token, "Login successful",
                    request.getEmail(), "");

            return ResponseEntity.ok(ApiResponse.success("Login successful", authResponse));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Invalid credentials"));
        }
    }
}