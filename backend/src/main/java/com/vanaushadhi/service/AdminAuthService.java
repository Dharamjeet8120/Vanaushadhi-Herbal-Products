package com.vanaushadhi.service;

import com.vanaushadhi.repository.AdminRepository;
import com.vanaushadhi.security.JwtService;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AdminAuthService {

    private final AdminRepository repo;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AdminAuthService(AdminRepository repo, PasswordEncoder encoder, JwtService jwt) {
        this.repo = repo;
        this.encoder = encoder;
        this.jwt = jwt;
    }

    public String login(String username, String password) {
        var admin = repo.findByUsername(username)
                .orElseThrow(() -> new BadCredentialsException("Invalid credentials"));
        if (!encoder.matches(password, admin.getPasswordHash())) {
            throw new BadCredentialsException("Invalid credentials");
        }
        return jwt.generate(admin.getUsername());
    }
}
