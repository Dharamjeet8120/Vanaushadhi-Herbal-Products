package com.vanaushadhi.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/** FAQs, certifications jaisa chhota website content — admin se add/edit. */
@Entity
@Table(name = "site_content", indexes = @Index(name = "idx_content_type", columnList = "type"))
public class ContentItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // varchar (MySQL enum nahi), taaki naye types (jaise OEM) bina ALTER ke save ho sakein
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30, columnDefinition = "varchar(30)")
    private ContentType type;

    @Column(nullable = false, length = 500)
    private String title;

    @Column(length = 5000)
    private String body;

    @Column(length = 255)
    private String groupName;

    // photo (OEM items) - upload ke baad mila /product-images/... path
    @Column(length = 500)
    private String imageUrl;

    private Integer sortOrder = 0;
    private Boolean active = true;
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

    public ContentItem() {}

    public ContentItem(ContentType type, String groupName, String title, String body, int sortOrder) {
        this.type = type;
        this.groupName = groupName;
        this.title = title;
        this.body = body;
        this.sortOrder = sortOrder;
        this.active = true;
    }

    public Long getId() { return id; }
    public ContentType getType() { return type; }
    public void setType(ContentType type) { this.type = type; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getBody() { return body; }
    public void setBody(String body) { this.body = body; }
    public String getGroupName() { return groupName; }
    public void setGroupName(String groupName) { this.groupName = groupName; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public Integer getSortOrder() { return sortOrder; }
    public void setSortOrder(Integer sortOrder) { this.sortOrder = sortOrder; }
    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
