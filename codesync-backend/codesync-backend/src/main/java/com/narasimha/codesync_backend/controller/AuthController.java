package com.narasimha.codesync_backend.controller;

import com.narasimha.codesync_backend.dto.JwtResponse;
import com.narasimha.codesync_backend.dto.LoginRequest;
import com.narasimha.codesync_backend.dto.RegisterRequest;
import com.narasimha.codesync_backend.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin("*")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public String register(@RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public JwtResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }
}