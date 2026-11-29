package com.vanaushadhi.config;

import com.vanaushadhi.entity.Admin;
import com.vanaushadhi.repository.AdminRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

/**
 * Login checks the `admins` table, so the admin from application.properties
 * (app.admin.username / app.admin.password) must exist there.
 * On every startup: create the admin if missing, or update the password if it changed.
 * Override with APP_ADMIN_USERNAME / APP_ADMIN_PASSWORD environment variables.
 */
@Configuration
public class AdminInitializer {

    private static final Logger log = LoggerFactory.getLogger(AdminInitializer.class);

    @Value("${app.admin.username:}")
    private String username;

    @Value("${app.admin.password:}")
    private String password;

    @Bean
    CommandLineRunner seedAdmin(AdminRepository repo, PasswordEncoder encoder) {
        return args -> {
            if (username.isBlank() || password.isBlank()) {
                log.warn("app.admin.username / app.admin.password not set - no admin was created.");
                return;
            }

            var existing = repo.findByUsername(username);
            if (existing.isEmpty()) {
                Admin admin = new Admin();
                admin.setUsername(username);
                admin.setPasswordHash(encoder.encode(password));
                repo.save(admin);
                log.info("Admin '{}' created.", username);
            } else if (!encoder.matches(password, existing.get().getPasswordHash())) {
                Admin admin = existing.get();
                admin.setPasswordHash(encoder.encode(password));
                repo.save(admin);
                log.info("Admin '{}' password updated from configuration.", username);
            }
        };
    }
}
