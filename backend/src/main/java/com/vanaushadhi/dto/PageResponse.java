package com.vanaushadhi.dto;

import org.springframework.data.domain.Page;
import java.util.List;

/** Paged list. `page` 1 se shuru hota hai (frontend ke liye aasaan). */
public record PageResponse<T>(List<T> content, int page, int size, long totalElements, int totalPages) {

    public static <T> PageResponse<T> of(Page<T> p) {
        return new PageResponse<>(p.getContent(), p.getNumber() + 1, p.getSize(),
                p.getTotalElements(), Math.max(1, p.getTotalPages()));
    }
}
