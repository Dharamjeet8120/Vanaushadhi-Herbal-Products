package com.vanaushadhi.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.vanaushadhi.dto.CategoryRequestDTO;
import com.vanaushadhi.dto.CategoryResponseDTO;
import com.vanaushadhi.entity.Category;
import com.vanaushadhi.exception.ConflictException;
import com.vanaushadhi.repository.CategoryRepository;
import com.vanaushadhi.repository.ProductRepository;

@Service
public class CategoryService {

    private final CategoryRepository repo;
    private final ProductRepository products;

    public CategoryService(CategoryRepository repo, ProductRepository products) {
        this.repo = repo;
        this.products = products;
    }

    /** Website ke liye: sirf active categories, order ke saath. */
    @Transactional(readOnly = true)
    public List<CategoryResponseDTO> publicList() {
        return withCounts(repo.findByActiveTrueOrderBySortOrderAscNameAsc());
    }

    /** Admin ke liye: saari categories + product count. */
    @Transactional(readOnly = true)
    public List<CategoryResponseDTO> adminList() {
        return withCounts(repo.findAllByOrderBySortOrderAscNameAsc());
    }

    @Transactional
    public CategoryResponseDTO create(CategoryRequestDTO d) {
        String name = d.getName().trim();
        repo.findByNameIgnoreCase(name).ifPresent(c -> {
            throw new ConflictException("Category \"" + name + "\" pehle se hai.");
        });

        Category c = new Category();
        c.setName(name);
        c.setDescription(SlugUtil.clean(d.getDescription()));
        c.setActive(d.getActive() == null || d.getActive());
        c.setSortOrder(d.getSortOrder() != null ? d.getSortOrder() : nextSortOrder());
        c.setSlug(uniqueSlug(d.getSlug(), name, null));
        return toDto(repo.save(c));
    }

    /** Naam badla to us category ke saare products bhi naye naam par shift ho jaate hain. */
    @Transactional
    public CategoryResponseDTO update(Long id, CategoryRequestDTO d) {
        Category c = get(id);
        String newName = d.getName().trim();
        String oldName = c.getName();

        repo.findByNameIgnoreCase(newName)
                .filter(other -> !other.getId().equals(id))
                .ifPresent(other -> {
                    throw new ConflictException("Category \"" + newName + "\" pehle se hai.");
                });

        if (!oldName.equals(newName)) {
            products.renameCategory(oldName, newName);
        }

        c.setName(newName);
        c.setDescription(SlugUtil.clean(d.getDescription()));
        if (d.getActive() != null) c.setActive(d.getActive());
        if (d.getSortOrder() != null) c.setSortOrder(d.getSortOrder());
        c.setSlug(uniqueSlug(d.getSlug(), newName, id));
        return toDto(repo.save(c));
    }

    /**
     * Delete. Agar category mein products hain:
     *  - moveTo diya ho to products us category mein shift karke delete,
     *  - warna 409 error.
     */
    @Transactional
    public void delete(Long id, String moveTo) {
        Category c = get(id);
        long count = products.countByCategory(c.getName());

        if (count > 0) {
            String target = SlugUtil.clean(moveTo);
            if (target == null) {
                throw new ConflictException("Is category mein " + count
                        + " product(s) hain. Pehle unhe doosri category mein move karein.");
            }
            Category to = repo.findByNameIgnoreCase(target)
                    .orElseThrow(() -> new IllegalArgumentException("Move karne wali category nahi mili."));
            if (to.getId().equals(id)) {
                throw new IllegalArgumentException("Usi category mein move nahi kar sakte.");
            }
            products.renameCategory(c.getName(), to.getName());
        }
        repo.delete(c);
    }

    @Transactional
    public List<CategoryResponseDTO> reorder(List<Long> ids) {
        for (int i = 0; i < ids.size(); i++) {
            Category c = get(ids.get(i));
            c.setSortOrder(i + 1);
            repo.save(c);
        }
        return adminList();
    }

    public Category get(Long id) {
        return repo.findById(id).orElseThrow(() -> new NoSuchElementException("Category not found"));
    }

    // ---------- helpers ----------
    private int nextSortOrder() {
        return repo.findAll().stream()
                .map(Category::getSortOrder)
                .filter(v -> v != null)
                .max(Integer::compare)
                .orElse(0) + 1;
    }

    private String uniqueSlug(String requested, String name, Long selfId) {
        String base = SlugUtil.slugify(requested == null || requested.isBlank() ? name : requested);
        if (base.isEmpty()) base = "category";
        String slug = base;
        int i = 2;
        while (true) {
            var existing = repo.findBySlug(slug);
            if (existing.isEmpty() || existing.get().getId().equals(selfId)) return slug;
            slug = base + "-" + i++;
        }
    }

    private Map<String, long[]> counts() {
        Map<String, long[]> map = new HashMap<>();
        for (Object[] row : products.countPerCategory()) {
            if (row[0] == null) continue;
            long total = ((Number) row[1]).longValue();
            long active = row[2] == null ? 0 : ((Number) row[2]).longValue();
            map.put(((String) row[0]).toLowerCase(), new long[]{total, active});
        }
        return map;
    }

    private List<CategoryResponseDTO> withCounts(List<Category> list) {
        Map<String, long[]> counts = counts();
        return list.stream().map(c -> {
            long[] n = counts.getOrDefault(c.getName().toLowerCase(), new long[]{0, 0});
            return CategoryResponseDTO.of(c, n[0], n[1]);
        }).toList();
    }

    private CategoryResponseDTO toDto(Category c) {
        long[] n = counts().getOrDefault(c.getName().toLowerCase(), new long[]{0, 0});
        return CategoryResponseDTO.of(c, n[0], n[1]);
    }
}
