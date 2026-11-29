package com.vanaushadhi.controller;

import com.vanaushadhi.dto.AdminLoginDTO;
import com.vanaushadhi.dto.LoginResponseDTO;
import com.vanaushadhi.service.AdminAuthService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
public class AdminAuthController {

    private final AdminAuthService service;

    public AdminAuthController(AdminAuthService service) {
        this.service = service;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(@Valid @RequestBody AdminLoginDTO dto) {
        String token = service.login(dto.getUsername(), dto.getPassword());
        return ResponseEntity.ok(new LoginResponseDTO(token, dto.getUsername()));
    }
}
