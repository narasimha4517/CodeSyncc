package com.narasimha.codesync_backend.config;

import com.narasimha.codesync_backend.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class JwtService {

    @Autowired
    private JwtUtil jwtUtil;

    public String generateToken(String email) {
        return jwtUtil.generateToken(email);
    }

    public String extractEmail(String token) {
        return jwtUtil.extractEmail(token);
    }

    public boolean validateToken(String token) {
        return jwtUtil.validateToken(token);
    }
}