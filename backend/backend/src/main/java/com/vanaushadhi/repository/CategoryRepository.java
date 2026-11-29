package com.vanaushadhi.repository;

import com.vanaushadhi.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CategoryRepository extends JpaRepository<Category, Long> {
    List<Category> findAllByOrderBySortOrderAscNameAsc();
    List<Category> findByActiveTrueOrderBySortOrderAscNameAsc();
    Optional<Category> findByNameIgnoreCase(String name);
    Optional<Category> findBySlug(String slug);
}
