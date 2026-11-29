package com.vanaushadhi.config;

import com.vanaushadhi.entity.Product;
import com.vanaushadhi.repository.ProductRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;
import org.springframework.core.io.ClassPathResource;

import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;

/**
 * First start only: if the products table is empty, add the starter powders
 * (and copy their photos into the upload folder) so the website is not empty.
 * Turn off with APP_SEED_PRODUCTS=false.
 */
@Configuration
public class ProductSeeder {

    private static final Logger log = LoggerFactory.getLogger(ProductSeeder.class);

    private static final String CATEGORY = "Herbal Powders & Extracts";

    // file name (without .jpg), product name, botanical name
    private static final String[][] STARTERS = {
            {"henna", "Henna Powder", "Lawsonia inermis"},
            {"indigo", "Indigo Powder", "Indigofera tinctoria"},
            {"amla", "Amla Powder", "Phyllanthus emblica"},
            {"reetha", "Reetha Powder", "Sapindus mukorossi"},
            {"shikakai", "Shikakai Powder", "Acacia concinna"}
    };

    @Bean
    @Order(5)
    CommandLineRunner seedProducts(ProductRepository repo,
                                   @Value("${app.upload-dir:uploads/products}") String uploadDir,
                                   @Value("${app.seed-products:true}") boolean enabled) {
        return args -> {
            if (!enabled || repo.count() > 0) {
                return;
            }

            Path target = Paths.get(uploadDir).toAbsolutePath().normalize();
            Files.createDirectories(target);

            for (String[] row : STARTERS) {
                String file = row[0] + ".jpg";
                ClassPathResource image = new ClassPathResource("seed-images/" + file);
                String imageUrl = null;
                if (image.exists()) {
                    try (InputStream in = image.getInputStream()) {
                        Files.copy(in, target.resolve(file), StandardCopyOption.REPLACE_EXISTING);
                    }
                    imageUrl = "/product-images/" + file;
                }

                Product p = new Product();
                p.setName(row[1]);
                p.setBotanicalName(row[2]);
                p.setCategory(CATEGORY);
                p.setDescription(row[1] + " (" + row[2] + ") supplied to wholesalers, brands and manufacturers. "
                        + "Pack sizes and forms to suit your requirement. Send an enquiry for specifications and availability.");
                p.setShortDescription("Natural " + row[1].toLowerCase() + " for herbal, haircare and cosmetic use.");
                p.setForm("Fine Powder");
                p.setPackaging("Bulk & Customized Packaging Available");
                p.setStorageInstructions("Store in a cool, dry place away from direct sunlight and moisture.");
                p.setSlug(row[0] + "-powder");
                p.setImageUrl(imageUrl);
                p.setActive(true);
                repo.save(p);
            }
            log.info("Added {} starter products.", STARTERS.length);
        };
    }
}
