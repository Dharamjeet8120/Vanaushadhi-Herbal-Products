package com.vanaushadhi.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/** Admin → Company details form. */
public class SiteSettingsDTO {
    @NotBlank(message = "Company name zaroori hai") @Size(max = 150) private String companyName;
    @Size(max = 200) private String tagline;
    @Size(max = 1000) private String address;
    @Size(max = 30) private String phone;
    @Size(max = 30) private String alternatePhone;
    @Size(max = 30) private String whatsapp;
    @Email(message = "Email sahi nahi hai") @Size(max = 150) private String email;
    @Size(max = 150) private String workingHours;
    @Size(max = 1000) private String mapUrl;
    private Boolean showMap;
    @Size(max = 2000) private String mapEmbedUrl;
    @Size(max = 50) private String gstNumber;
    @Size(max = 50) private String iecNumber;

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
}
