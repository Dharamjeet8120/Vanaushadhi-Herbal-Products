package com.vanaushadhi.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class EnquiryRequestDTO {
    @NotBlank @Size(max = 255) private String name;
    @NotBlank @Email @Size(max = 255) private String email;
    @Size(max = 255) private String phone;
    @Size(max = 255) private String subject;
    @NotBlank @Size(max = 5000) private String message;

    // Optional: kis product page se enquiry aayi
    private Long productId;
    @Size(max = 255) private String productName;
    @Size(max = 500) private String sourcePage;

    /** Spam trap: website form mein yeh field chhupa rehta hai. Bhara ho to bot hai. */
    private String website;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public Long getProductId() { return productId; }
    public void setProductId(Long productId) { this.productId = productId; }
    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }
    public String getSourcePage() { return sourcePage; }
    public void setSourcePage(String sourcePage) { this.sourcePage = sourcePage; }
    public String getWebsite() { return website; }
    public void setWebsite(String website) { this.website = website; }
}
