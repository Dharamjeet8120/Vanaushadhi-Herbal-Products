package com.vanaushadhi.dto;

import com.vanaushadhi.entity.Category;
import java.time.LocalDateTime;

/** Category + kitne products usme hain. */
public record CategoryResponseDTO(
        Long id,
        String name,
        String slug,
        String description,
        Integer sortOrder,
        Boolean active,
        long productCount,
        long activeProductCount,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {

    public static CategoryResponseDTO of(Category c, long productCount, long activeProductCount) {
        return new CategoryResponseDTO(c.getId(), c.getName(), c.getSlug(), c.getDescription(),
                c.getSortOrder(), Boolean.TRUE.equals(c.getActive()), productCount, activeProductCount,
                c.getCreatedAt(), c.getUpdatedAt());
    }
}
