package com.vanaushadhi.service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.NoSuchElementException;
import java.util.Objects;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.vanaushadhi.dto.ProductRequestDTO;
import com.vanaushadhi.entity.Product;
import com.vanaushadhi.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository repo;

    public ProductService(ProductRepository repo) {
        this.repo = repo;
    }

    public List<Product> list() {
        return repo.findAll();
    }

    public List<Product> publicList() {
        return repo.findByActiveTrueOrderByNameAsc();
    }

    public List<Product> byCategory(String category) {
        return repo.findByCategoryIgnoreCaseAndActiveTrueOrderByNameAsc(category.trim());
    }

    public Product get(Long id) {
        return repo.findById(id).orElseThrow(() -> new NoSuchElementException("Product not found"));
    }

    public Product getPublic(Long id) {
        Product p = get(id);
        if (!Boolean.TRUE.equals(p.getActive())) {
            throw new NoSuchElementException("Product not found");
        }
        return p;
    }

    /** Website product page: slug se (sirf active). */
    public Product getPublicBySlug(String slug) {
        return repo.findBySlugAndActiveTrue(slug).orElseThrow(() -> new NoSuchElementException("Product not found"));
    }

    public Product create(ProductRequestDTO d) {
        Product p = new Product();
        apply(p, d);
        return repo.save(p);
    }

    public Product update(Long id, ProductRequestDTO d) {
        Product p = get(id);
        apply(p, d);
        return repo.save(p);
    }

    public void delete(Long id) {
        repo.delete(get(id));
    }

    /** Sirf Active / Inactive badalna — baaki details same. */
    public Product setActive(Long id, boolean active) {
        Product p = get(id);
        p.setActive(active);
        return repo.save(p);
    }

    /** Copy banata hai: naam ke saath "(Copy)", inactive, naya slug. */
    public Product duplicate(Long id) {
        Product src = get(id);
        Product p = new Product();
        p.setName(truncate(src.getName() + " (Copy)", 255));
        p.setCategory(src.getCategory());
        p.setBotanicalName(src.getBotanicalName());
        p.setDescription(src.getDescription());
        p.setImageUrl(src.getImageUrl());
        p.setGallery(new ArrayList<>(src.getGallery()));
        p.setShortDescription(src.getShortDescription());
        p.setKeyBenefits(src.getKeyBenefits());
        p.setApplications(src.getApplications());
        p.setPlantPartUsed(src.getPlantPartUsed());
        p.setForm(src.getForm());
        p.setAppearance(src.getAppearance());
        p.setPackaging(src.getPackaging());
        p.setStorageInstructions(src.getStorageInstructions());
        p.setMetaTitle(src.getMetaTitle());
        p.setMetaDescription(src.getMetaDescription());
        p.setShowInHerbGuide(false); // copy guide mein double na dikhe
        p.setHerbName(src.getHerbName());
        p.setHerbColor(src.getHerbColor());
        p.setHerbNote(src.getHerbNote());
        p.setSlug(uniqueSlug(src.getSlug() == null ? null : src.getSlug() + "-copy", p.getName(), null));
        p.setActive(false); // copy pehle hidden rahe, admin check karke active kare
        return repo.save(p);
    }

    /**
     * Bulk: action = activate | deactivate | delete.
     * Returns { "updated": n, "notFound": [ids] }.
     */
    @Transactional
    public Map<String, Object> bulk(List<Long> ids, String action) {
        String a = action == null ? "" : action.trim().toLowerCase(Locale.ROOT);
        if (!List.of("activate", "deactivate", "delete").contains(a)) {
            throw new IllegalArgumentException("action must be activate, deactivate or delete");
        }

        List<Long> notFound = new ArrayList<>();
        int done = 0;
        for (Long id : ids.stream().filter(Objects::nonNull).distinct().toList()) {
            var found = repo.findById(id);
            if (found.isEmpty()) {
                notFound.add(id);
                continue;
            }
            Product p = found.get();
            switch (a) {
                case "delete" -> repo.delete(p);
                case "activate" -> { p.setActive(true); repo.save(p); }
                default -> { p.setActive(false); repo.save(p); }
            }
            done++;
        }

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("updated", done);
        result.put("notFound", notFound);
        return result;
    }

    private static String truncate(String text, int max) {
        return text.length() <= max ? text : text.substring(0, max);
    }

    private void apply(Product p, ProductRequestDTO d) {
        p.setName(d.getName().trim());
        p.setCategory(d.getCategory());
        p.setBotanicalName(d.getBotanicalName());
        p.setDescription(d.getDescription());
        p.setImageUrl(d.getImageUrl());
        p.setGallery(d.getGallery() == null ? List.of() : d.getGallery().stream()
                .filter(Objects::nonNull)
                .map(String::trim)
                .filter(url -> !url.isEmpty() && !url.equals(d.getImageUrl()))
                .distinct()
                .limit(12)
                .toList());
        p.setShortDescription(d.getShortDescription());
        p.setKeyBenefits(d.getKeyBenefits());
        p.setApplications(d.getApplications());
        p.setPlantPartUsed(d.getPlantPartUsed());
        p.setForm(d.getForm());
        p.setAppearance(d.getAppearance());
        p.setPackaging(d.getPackaging());
        p.setStorageInstructions(d.getStorageInstructions());
        p.setMetaTitle(d.getMetaTitle());
        p.setMetaDescription(d.getMetaDescription());
        p.setSlug(uniqueSlug(d.getSlug(), p.getName(), p.getId()));
        p.setActive(d.getActive() == null || d.getActive());
        p.setShowInHerbGuide(Boolean.TRUE.equals(d.getShowInHerbGuide()));
        p.setHerbName(SlugUtil.clean(d.getHerbName()));
        p.setHerbColor(SlugUtil.clean(d.getHerbColor()));
        p.setHerbNote(SlugUtil.clean(d.getHerbNote()));
    }

    /** URL slug from the given text (or the product name), made unique among products. */
    private String uniqueSlug(String requested, String name, Long selfId) {
        String base = slugify(requested == null || requested.isBlank() ? name : requested);
        if (base.isEmpty()) {
            base = "product";
        }
        String slug = base;
        int i = 2;
        while (true) {
            var existing = repo.findBySlug(slug);
            if (existing.isEmpty() || existing.get().getId().equals(selfId)) {
                return slug;
            }
            slug = base + "-" + i++;
        }
    }

    private static String slugify(String text) {
        return text.toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9]+", "-").replaceAll("(^-+|-+$)", "");
    }
}
