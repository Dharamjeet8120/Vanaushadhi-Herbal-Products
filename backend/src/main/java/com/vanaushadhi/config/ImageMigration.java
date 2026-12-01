package com.vanaushadhi.config;

import com.vanaushadhi.service.ImageStorageService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;

import java.nio.file.DirectoryStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

/**
 * Har startup par: upload folder (uploads/products) ki jo images abhi database mein nahi hain,
 * unhe database mein copy kar deta hai. Isse purani images (GitHub ke uploads folder wali,
 * aur starter products ki) online database mein aa jaati hain. Pehle se maujood images skip.
 * Koi error ho to sirf warning — app start hota rehta hai.
 */
@Configuration
public class ImageMigration {

    private static final Logger log = LoggerFactory.getLogger(ImageMigration.class);

    @Bean
    @Order(6) // ProductSeeder (5) ke baad, taaki starter images bhi aa jaayein
    CommandLineRunner migrateDiskImages(ImageStorageService images,
                                        @Value("${app.upload-dir:uploads/products}") String dir) {
        return args -> {
            Path folder = Paths.get(dir).toAbsolutePath().normalize();
            if (!Files.isDirectory(folder)) return;

            int added = 0;
            try (DirectoryStream<Path> files = Files.newDirectoryStream(folder)) {
                for (Path file : files) {
                    String name = file.getFileName().toString();
                    try {
                        if (!Files.isRegularFile(file) || images.exists(name)) continue;
                        if (images.importBytes(name, Files.readAllBytes(file))) added++;
                    } catch (Exception ex) {
                        log.warn("Image {} database mein nahi gayi: {}", name, ex.getMessage());
                    }
                }
            } catch (Exception ex) {
                log.warn("Image migration skip hua: {}", ex.getMessage());
            }
            if (added > 0) log.info("Images: {} file(s) upload folder se database mein copy hui.", added);
        };
    }
}
