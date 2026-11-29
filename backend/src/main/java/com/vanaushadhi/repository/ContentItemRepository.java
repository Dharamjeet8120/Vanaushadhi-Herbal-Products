package com.vanaushadhi.repository;

import com.vanaushadhi.entity.ContentItem;
import com.vanaushadhi.entity.ContentType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ContentItemRepository extends JpaRepository<ContentItem, Long> {
    List<ContentItem> findByTypeOrderBySortOrderAscIdAsc(ContentType type);
    List<ContentItem> findByTypeAndActiveTrueOrderBySortOrderAscIdAsc(ContentType type);
    long countByType(ContentType type);
}
