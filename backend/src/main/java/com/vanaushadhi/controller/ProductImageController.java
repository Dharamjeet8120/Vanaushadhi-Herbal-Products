package com.vanaushadhi.controller;

import com.vanaushadhi.service.ImageStorageService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.CacheControl;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.concurrent.TimeUnit;

/**
 * GET /product-images/{fileName}
 * Pehle database mein dhoondhta hai; na mile to purane upload folder mein (local computer ke liye).
 * Public hai (SecurityConfig: GET /product-images/** permitAll).
 */
@RestController
public class ProductImageController {

    private final ImageStorageService images;
    private final Path uploadDir;

    public ProductImageController(ImageStorageService images,
                                  @Value("${app.upload-dir:uploads/products}") String dir) {
        this.images = images;
        this.uploadDir = Paths.get(dir).toAbsolutePath().normalize();
    }

    @GetMapping("/product-images/{fileName:.+}")
    public ResponseEntity<byte[]> get(@PathVariable String fileName) throws IOException {
        if (!ImageStorageService.isSafeName(fileName)) {
            return ResponseEntity.notFound().build();
        }

        // File names UUID hain, kabhi badalte nahi — browser 30 din cache kar sakta hai
        CacheControl cache = CacheControl.maxAge(30, TimeUnit.DAYS).cachePublic();

        var stored = images.find(fileName);
        if (stored.isPresent()) {
            return ResponseEntity.ok()
                    .cacheControl(cache)
                    .contentType(MediaType.parseMediaType(stored.get().getContentType()))
                    .body(stored.get().getData());
        }

        // Fallback: purani disk wali image (local computer)
        Path file = uploadDir.resolve(fileName).normalize();
        if (file.startsWith(uploadDir) && Files.isRegularFile(file)) {
            return ResponseEntity.ok()
                    .cacheControl(cache)
                    .contentType(MediaType.parseMediaType(ImageStorageService.contentTypeFor(fileName)))
                    .body(Files.readAllBytes(file));
        }
        return ResponseEntity.notFound().build();
    }
}
