package com.vanaushadhi.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String category;
    private String botanicalName;

    @Column(length = 6000)
    private String description;

    private String imageUrl;

    // ---- extra product details ----
    @Column(length = 500) private String shortDescription;
    @Column(length = 3000) private String keyBenefits;
    @Column(length = 1000) private String applications;
    @Column(length = 255) private String plantPartUsed;
    @Column(name = "product_form", length = 255) private String form;
    @Column(length = 255) private String appearance;
    @Column(length = 255) private String packaging;
    @Column(length = 500) private String storageInstructions;
    @Column(length = 255) private String metaTitle;
    @Column(length = 500) private String metaDescription;
    @Column(length = 255) private String slug;
    private Boolean active = true;

    // ---- Website "Herb Guide" page ----
    private Boolean showInHerbGuide;
    @Column(length = 255) private String herbName;   // jaise "Henna" (khaali = product name)
    @Column(length = 255) private String herbColor;  // powder ka rang
    // TEXT: MySQL ki 65,535-byte row limit se bachne ke liye (VARCHAR(2000) table mein fit nahi hota)
    @Column(columnDefinition = "TEXT") private String herbNote;  // guide ka description (khaali = short description)

    /** Extra photos (gallery). Main photo `imageUrl` hai; yeh uske alawa hain, order ke saath. */
    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "product_images", joinColumns = @JoinColumn(name = "product_id"))
    @OrderColumn(name = "position")
    @Column(name = "image_url", length = 255)
    private List<String> gallery = new ArrayList<>();

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        if (createdAt == null) createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public Product() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getBotanicalName() { return botanicalName; }
    public void setBotanicalName(String botanicalName) { this.botanicalName = botanicalName; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public String getShortDescription() { return shortDescription; }
    public void setShortDescription(String shortDescription) { this.shortDescription = shortDescription; }
    public String getKeyBenefits() { return keyBenefits; }
    public void setKeyBenefits(String keyBenefits) { this.keyBenefits = keyBenefits; }
    public String getApplications() { return applications; }
    public void setApplications(String applications) { this.applications = applications; }
    public String getPlantPartUsed() { return plantPartUsed; }
    public void setPlantPartUsed(String plantPartUsed) { this.plantPartUsed = plantPartUsed; }
    public String getForm() { return form; }
    public void setForm(String form) { this.form = form; }
    public String getAppearance() { return appearance; }
    public void setAppearance(String appearance) { this.appearance = appearance; }
    public String getPackaging() { return packaging; }
    public void setPackaging(String packaging) { this.packaging = packaging; }
    public String getStorageInstructions() { return storageInstructions; }
    public void setStorageInstructions(String storageInstructions) { this.storageInstructions = storageInstructions; }
    public String getMetaTitle() { return metaTitle; }
    public void setMetaTitle(String metaTitle) { this.metaTitle = metaTitle; }
    public String getMetaDescription() { return metaDescription; }
    public void setMetaDescription(String metaDescription) { this.metaDescription = metaDescription; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }
    public Boolean getShowInHerbGuide() { return Boolean.TRUE.equals(showInHerbGuide); }
    public void setShowInHerbGuide(Boolean showInHerbGuide) { this.showInHerbGuide = showInHerbGuide; }
    public String getHerbName() { return herbName; }
    public void setHerbName(String herbName) { this.herbName = herbName; }
    public String getHerbColor() { return herbColor; }
    public void setHerbColor(String herbColor) { this.herbColor = herbColor; }
    public String getHerbNote() { return herbNote; }
    public void setHerbNote(String herbNote) { this.herbNote = herbNote; }
    public List<String> getGallery() { return gallery; }
    public void setGallery(List<String> gallery) {
        this.gallery.clear();
        if (gallery != null) this.gallery.addAll(gallery);
    }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
