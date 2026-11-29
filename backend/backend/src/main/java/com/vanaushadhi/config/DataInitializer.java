package com.vanaushadhi.config;

import com.vanaushadhi.entity.Category;
import com.vanaushadhi.repository.CategoryRepository;
import com.vanaushadhi.repository.EnquiryRepository;
import com.vanaushadhi.repository.ProductRepository;
import com.vanaushadhi.service.SlugUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;
import org.springframework.transaction.support.TransactionTemplate;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

/**
 * Har startup par (safe, baar-baar chalne par kuch nahi bigadta):
 * 1. Purani enquiries jinka status khaali hai -> NEW
 * 2. Categories table khaali ho to: default 3 categories + products mein jo bhi category use hui hai
 * 3. Products mein koi nayi category ho jo table mein nahi -> table mein add
 */
@Configuration
public class DataInitializer {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    static final List<String> DEFAULT_CATEGORIES = List.of(
            "Herbal Powders & Extracts",
            "Natural Oils",
            "Ayurvedic Lifestyle Products");

    @Bean
    @Order(10) // ProductSeeder ke baad
    CommandLineRunner initData(CategoryRepository categories,
                               ProductRepository products,
                               EnquiryRepository enquiries,
                               TransactionTemplate tx) {
        return args -> tx.executeWithoutResult(status -> {
            int fixed = enquiries.fillMissingStatus();
            if (fixed > 0) log.info("{} old enquiries marked as NEW.", fixed);

            Set<String> wanted = new LinkedHashSet<>();
            if (categories.count() == 0) wanted.addAll(DEFAULT_CATEGORIES);
            wanted.addAll(products.distinctCategories());

            List<String> added = new ArrayList<>();
            int order = categories.findAll().stream()
                    .map(Category::getSortOrder).filter(v -> v != null).max(Integer::compare).orElse(0);

            for (String name : wanted) {
                String clean = name == null ? "" : name.trim();
                if (clean.isEmpty() || categories.findByNameIgnoreCase(clean).isPresent()) continue;

                Category c = new Category();
                c.setName(clean);
                String slug = SlugUtil.slugify(clean);
                if (slug.isEmpty() || categories.findBySlug(slug).isPresent()) slug = slug + "-" + (order + 1);
                c.setSlug(slug);
                c.setSortOrder(++order);
                c.setActive(true);
                categories.save(c);
                added.add(clean);
            }
            if (!added.isEmpty()) log.info("Categories added: {}", added);
        });
    }
}
