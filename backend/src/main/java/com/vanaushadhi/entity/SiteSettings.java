package com.vanaushadhi.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

/** Company ki details (naam, address, phone, email...) — admin se badli jaati hain. Sirf ek row (id = 1). */
@Entity
@Table(name = "site_settings")
public class SiteSettings {

    @Id
    private Long id = 1L;

    @Column(length = 150)
    private String companyName;

    @Column(length = 200)
    private String tagline;

    @Column(length = 1000)
    private String address;

    @Column(length = 30)
    private String phone;

    @Column(length = 30)
    private String alternatePhone;

    @Column(length = 30)
    private String whatsapp;

    @Column(length = 150)
    private String email;

    @Column(length = 150)
    private String workingHours;

    // Google Maps ka link (Share → Copy link)
    @Column(length = 1000)
    private String mapUrl;

    // Contact page par map dikhana hai ya nahi
    private Boolean showMap;

    // Google Maps → Share → "Embed a map" wala link / iframe (khaali ho to address se map banta hai)
    @Column(length = 2000)
    private String mapEmbedUrl;

    @Column(length = 50)
    private String gstNumber;

    @Column(length = 50)
    private String iecNumber;

    private LocalDateTime updatedAt;

    @PrePersist
    @PreUpdate
    void touch() {
        updatedAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }
    public String getTagline() { return tagline; }
    public void setTagline(String tagline) { this.tagline = tagline; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getAlternatePhone() { return alternatePhone; }
    public void setAlternatePhone(String alternatePhone) { this.alternatePhone = alternatePhone; }
    public String getWhatsapp() { return whatsapp; }
    public void setWhatsapp(String whatsapp) { this.whatsapp = whatsapp; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getWorkingHours() { return workingHours; }
    public void setWorkingHours(String workingHours) { this.workingHours = workingHours; }
    public String getMapUrl() { return mapUrl; }
    public void setMapUrl(String mapUrl) { this.mapUrl = mapUrl; }
    public Boolean getShowMap() { return showMap; }
    public void setShowMap(Boolean showMap) { this.showMap = showMap; }
    public String getMapEmbedUrl() { return mapEmbedUrl; }
    public void setMapEmbedUrl(String mapEmbedUrl) { this.mapEmbedUrl = mapEmbedUrl; }
    public String getGstNumber() { return gstNumber; }
    public void setGstNumber(String gstNumber) { this.gstNumber = gstNumber; }
    public String getIecNumber() { return iecNumber; }
    public void setIecNumber(String iecNumber) { this.iecNumber = iecNumber; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
