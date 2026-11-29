package com.vanaushadhi.controller;

import com.vanaushadhi.dto.ContentRequestDTO;
import com.vanaushadhi.dto.OrderDTO;
import com.vanaushadhi.entity.ContentItem;
import com.vanaushadhi.entity.ContentType;
import com.vanaushadhi.service.ContentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Website content (FAQs, certifications).
 * GET /api/content?type=FAQ               public, active only
 * GET /api/content/admin/all?type=FAQ     admin, all
 */
@RestController
@RequestMapping("/api/content")
public class ContentController {

    private final ContentService service;

    public ContentController(ContentService service) {
        this.service = service;
    }

    @GetMapping
    public List<ContentItem> publicList(@RequestParam ContentType type) {
        return service.publicList(type);
    }

    @GetMapping("/admin/all")
    public List<ContentItem> adminList(@RequestParam ContentType type) {
        return service.adminList(type);
    }

    @PostMapping
    public ResponseEntity<ContentItem> create(@Valid @RequestBody ContentRequestDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(dto));
    }

    @PutMapping("/{id}")
    public ContentItem update(@PathVariable Long id, @Valid @RequestBody ContentRequestDTO dto) {
        return service.update(id, dto);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/reorder")
    public List<ContentItem> reorder(@Valid @RequestBody OrderDTO dto) {
        return service.reorder(dto.getIds());
    }
}
