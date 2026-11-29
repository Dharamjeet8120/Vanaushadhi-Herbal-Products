package com.vanaushadhi.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.vanaushadhi.dto.CategoryRequestDTO;
import com.vanaushadhi.dto.CategoryResponseDTO;
import com.vanaushadhi.dto.OrderDTO;
import com.vanaushadhi.service.CategoryService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {

    private final CategoryService service;

    public CategoryController(CategoryService service) {
        this.service = service;
    }

    // ---------- public ----------
    /** Website menu: active categories (order ke saath) + active product count. */
    @GetMapping
    public List<CategoryResponseDTO> publicList() {
        return service.publicList();
    }

    // ---------- admin ----------
    @GetMapping("/admin/all")
    public List<CategoryResponseDTO> adminList() {
        return service.adminList();
    }

    @PostMapping
    public ResponseEntity<CategoryResponseDTO> create(@Valid @RequestBody CategoryRequestDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(dto));
    }

    @PutMapping("/{id}")
    public CategoryResponseDTO update(@PathVariable Long id, @Valid @RequestBody CategoryRequestDTO dto) {
        return service.update(id, dto);
    }

    /** ?moveTo=Other Category — products ko shift karke delete */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, @RequestParam(required = false) String moveTo) {
        service.delete(id, moveTo);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/reorder")
    public List<CategoryResponseDTO> reorder(@Valid @RequestBody OrderDTO dto) {
        return service.reorder(dto.getIds());
    }
}
