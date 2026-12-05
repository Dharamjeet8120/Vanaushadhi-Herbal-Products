package com.vanaushadhi.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;
import org.springframework.jdbc.core.JdbcTemplate;

/**
 * Purane database ko naye code ke hisaab se theek karta hai.
 * Hibernate ne site_content.type ko MySQL ENUM('FAQ','CERTIFICATION') banaya tha; naya type OEM
 * usme save nahi hota, isliye column ko VARCHAR(30) kar dete hain. Dobara chalne par kuch nahi bigadta.
 */
@Configuration
public class SchemaFixer {

    private static final Logger log = LoggerFactory.getLogger(SchemaFixer.class);

    @Bean
    @Order(1)
    CommandLineRunner fixSchema(JdbcTemplate jdbc) {
        return args -> {
            try {
                String type = jdbc.queryForObject(
                        "SELECT DATA_TYPE FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() "
                                + "AND TABLE_NAME = 'site_content' AND COLUMN_NAME = 'type'",
                        String.class);
                if (type != null && !"varchar".equalsIgnoreCase(type)) {
                    jdbc.execute("ALTER TABLE site_content MODIFY COLUMN type VARCHAR(30) NOT NULL");
                    log.info("site_content.type ko VARCHAR(30) kar diya (OEM content ke liye).");
                }
            } catch (Exception e) {
                log.warn("site_content.type check nahi ho paya: {}", e.getMessage());
            }
        };
    }
}
