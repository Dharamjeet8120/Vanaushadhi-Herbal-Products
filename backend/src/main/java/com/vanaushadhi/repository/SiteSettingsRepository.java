package com.vanaushadhi.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.vanaushadhi.entity.SiteSettings;

public interface SiteSettingsRepository extends JpaRepository<SiteSettings, Long> {
}
