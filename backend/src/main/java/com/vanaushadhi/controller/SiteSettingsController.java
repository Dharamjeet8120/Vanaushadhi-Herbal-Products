package com.vanaushadhi.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.vanaushadhi.dto.SiteSettingsDTO;
import com.vanaushadhi.entity.SiteSettings;
import com.vanaushadhi.service.SiteSettingsService;

import jakarta.validation.Valid;

/**
 * Company details.
 * GET /api/settings   public (website footer, contact page)
 * PUT /api/settings   admin
 */
@RestController
@RequestMapping("/api/settings")
public class SiteSettingsController {

    private final SiteSettingsService service;

    public SiteSettingsController(SiteSettingsService service) {
        this.service = service;
    }

    @GetMapping
    public SiteSettings get() {
        return service.get();
    }

    @PutMapping
    public SiteSettings update(@Valid @RequestBody SiteSettingsDTO dto) {
        return service.update(dto);
    }
}
