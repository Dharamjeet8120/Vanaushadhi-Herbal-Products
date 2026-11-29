package com.vanaushadhi.controller;

import com.vanaushadhi.dto.ActiveDTO;
import com.vanaushadhi.dto.IdsActionDTO;
import com.vanaushadhi.dto.ProductRequestDTO;
import com.vanaushadhi.entity.Product;
import com.vanaushadhi.service.ImageStorageService;
import com.vanaushadhi.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService service;
    private final ImageStorageService images;

    public ProductController(ProductService service, ImageStorageService images) {
        this.service = service;
        this.images = images;
    }

    // ---------- public ----------
    @GetMapping
    public List<Product> publicProducts(@RequestParam(required = false) String category) {
        return (category == null || category.isBlank()) ? service.publicList() : service.byCategory(category);
    }

    @GetMapping("/{id}")
    public Product publicProduct(@PathVariable Long id) {
        return service.getPublic(id);
    }

    /** Website product page: /api/products/slug/neem-powder */
    @GetMapping("/slug/{slug}")
    public Product publicBySlug(@PathVariable String slug) {
        return service.getPublicBySlug(slug);
    }

    // ---------- admin ----------
    @GetMapping("/admin/all")
    public List<Product> adminAll() {
        return service.list();
    }

    @GetMapping("/admin/{id}")
    public Product adminGet(@PathVariable Long id) {
        return service.get(id);
    }

    @PostMapping
    public ResponseEntity<Product> create(@Valid @RequestBody ProductRequestDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(dto));
    }

    @PutMapping("/{id}")
    public Product update(@PathVariable Long id, @Valid @RequestBody ProductRequestDTO dto) {
        return service.update(id, dto);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    /** { "active": false } — website se hide / show */
    @PatchMapping("/{id}/status")
    public Product setStatus(@PathVariable Long id, @Valid @RequestBody ActiveDTO dto) {
        return service.setActive(id, dto.getActive());
    }

    /** Copy banata hai (inactive) */
    @PostMapping("/{id}/duplicate")
    public ResponseEntity<Product> duplicate(@PathVariable Long id) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.duplicate(id));
    }

    /** { "ids": [1,2], "action": "activate" | "deactivate" | "delete" } */
    @PostMapping("/bulk")
    public Map<String, Object> bulk(@Valid @RequestBody IdsActionDTO dto) {
        return service.bulk(dto.getIds(), dto.getAction());
    }

    @PostMapping(value = "/upload-image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Map<String, String> upload(@RequestParam("file") MultipartFile file) throws IOException {
        String filename = images.store(file);
        return Map.of("imageUrl", "/product-images/" + filename, "fileName", filename);
    }
}
