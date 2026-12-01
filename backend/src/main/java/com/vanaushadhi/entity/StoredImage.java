package com.vanaushadhi.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * Product image database mein (file system ki jagah).
 * Free hosting (Render) par disk har restart par saaf ho jaati hai — DB mein rakhne se images kabhi nahi jaati.
 * URL wahi rehta hai: /product-images/{fileName}
 */
@Entity
@Table(name = "stored_images")
public class StoredImage {

    @Id
    @Column(length = 100)
    private String fileName;          // jaise "3f2a...-uuid.jpg"

    @Column(nullable = false, length = 50)
    private String contentType;       // image/jpeg, image/png...

    @Lob
    @Column(nullable = false, columnDefinition = "LONGBLOB")
    private byte[] data;

    private Long sizeBytes;
    private LocalDateTime createdAt;

    @PrePersist
    void onCreate() {
        if (createdAt == null) createdAt = LocalDateTime.now();
        if (data != null) sizeBytes = (long) data.length;
    }

    public StoredImage() {}

    public StoredImage(String fileName, String contentType, byte[] data) {
        this.fileName = fileName;
        this.contentType = contentType;
        this.data = data;
    }

    public String getFileName() { return fileName; }
    public String getContentType() { return contentType; }
    public byte[] getData() { return data; }
    public Long getSizeBytes() { return sizeBytes; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
