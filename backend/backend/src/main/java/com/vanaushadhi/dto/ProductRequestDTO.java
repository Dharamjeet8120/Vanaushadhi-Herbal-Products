package com.vanaushadhi.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.ArrayList;
import java.util.List;

public class ProductRequestDTO {
    @NotBlank @Size(max = 255) private String name;
    @Size(max = 255) private String category;
    @Size(max = 255) private String botanicalName;
    @Size(max = 6000) private String description;
    @Size(max = 255) private String imageUrl;
    @Size(max = 500) private String shortDescription;
    @Size(max = 3000) private String keyBenefits;
    @Size(max = 1000) private String applications;
    @Size(max = 255) private String plantPartUsed;
    @Size(max = 255) private String form;
    @Size(max = 255) private String appearance;
    @Size(max = 255) private String packaging;
    @Size(max = 500) private String storageInstructions;
    @Size(max = 255) private String metaTitle;
    @Size(max = 500) private String metaDescription;
    @Size(max = 255) private String slug;
    private Boolean active = true;
    private Boolean showInHerbGuide = false;
    @Size(max = 255) private String herbName;
    @Size(max = 255) private String herbColor;
    @Size(max = 2000) private String herbNote;
    /** Extra gallery images (max 12). */
    @Size(max = 12) private List<@Size(max = 255) String> gallery = new ArrayList<>();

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
    public List<String> getGallery() { return gallery; }
    public void setGallery(List<String> gallery) { this.gallery = gallery; }
    public Boolean getShowInHerbGuide() { return showInHerbGuide; }
    public void setShowInHerbGuide(Boolean showInHerbGuide) { this.showInHerbGuide = showInHerbGuide; }
    public String getHerbName() { return herbName; }
    public void setHerbName(String herbName) { this.herbName = herbName; }
    public String getHerbColor() { return herbColor; }
    public void setHerbColor(String herbColor) { this.herbColor = herbColor; }
    public String getHerbNote() { return herbNote; }
    public void setHerbNote(String herbNote) { this.herbNote = herbNote; }
    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }
}
