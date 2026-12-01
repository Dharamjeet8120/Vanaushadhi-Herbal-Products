package com.vanaushadhi.service;

import com.vanaushadhi.entity.StoredImage;
import com.vanaushadhi.repository.StoredImageRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;

/**
 * Product images ab DATABASE mein save hoti hain (table: stored_images).
 * Fayda: free hosting par server restart / redeploy ke baad bhi images rehti hain.
 */
@Service
public class ImageStorageService {

    /** Ek image max 5 MB (database row ke liye safe; admin bhi 5 MB tak hi allow karta hai). */
    public static final long MAX_BYTES = 5L * 1024 * 1024;

    private static final Set<String> ALLOWED_EXTENSIONS = Set.of("jpg", "jpeg", "png", "gif", "webp");

    private static final Map<String, String> TYPES = Map.of(
            "jpg", "image/jpeg",
            "jpeg", "image/jpeg",
            "png", "image/png",
            "gif", "image/gif",
            "webp", "image/webp");

    private final StoredImageRepository repo;

    public ImageStorageService(StoredImageRepository repo) {
        this.repo = repo;
    }

    /** Upload hui image save karke uska file name return karta hai. */
    public String store(MultipartFile file) throws IOException {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Please choose an image file");
        }

        String contentType = file.getContentType();
        if (contentType == null || !contentType.toLowerCase(Locale.ROOT).startsWith("image/")) {
            throw new IllegalArgumentException("Only image files are allowed");
        }

        String ext = extensionOf(file.getOriginalFilename());
        if (!ALLOWED_EXTENSIONS.contains(ext)) {
            throw new IllegalArgumentException("Allowed image types: jpg, jpeg, png, gif, webp");
        }

        if (file.getSize() > MAX_BYTES) {
            throw new IllegalArgumentException("Image 5 MB se chhoti honi chahiye");
        }

        byte[] bytes = file.getBytes();
        if (!looksLikeImage(bytes)) {
            throw new IllegalArgumentException("File content is not a valid image");
        }

        String filename = UUID.randomUUID() + "." + ext;
        repo.save(new StoredImage(filename, TYPES.get(ext), bytes));
        return filename;
    }

    /** Disk ki purani image DB mein daalne ke liye (startup migration). false = skip hui. */
    public boolean importBytes(String filename, byte[] bytes) {
        String ext = extensionOf(filename);
        if (!ALLOWED_EXTENSIONS.contains(ext) || bytes.length == 0 || bytes.length > MAX_BYTES
                || !looksLikeImage(bytes) || !isSafeName(filename) || repo.existsById(filename)) {
            return false;
        }
        repo.save(new StoredImage(filename, TYPES.get(ext), bytes));
        return true;
    }

    public Optional<StoredImage> find(String filename) {
        if (!isSafeName(filename)) return Optional.empty();
        return repo.findById(filename);
    }

    public boolean exists(String filename) {
        return isSafeName(filename) && repo.existsById(filename);
    }

    public static String contentTypeFor(String filename) {
        return TYPES.getOrDefault(extensionOf(filename), "application/octet-stream");
    }

    /** Sirf simple naam: letters, digits, - _ . (koi "../" nahi) */
    public static boolean isSafeName(String name) {
        return name != null && name.length() <= 100 && name.matches("[A-Za-z0-9._-]+") && !name.contains("..");
    }

    private static String extensionOf(String original) {
        if (original == null || !original.contains(".")) {
            return "";
        }
        return original.substring(original.lastIndexOf('.') + 1)
                .toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9]", "");
    }

    /** Checks magic bytes for JPEG, PNG, GIF and WebP. */
    private static boolean looksLikeImage(byte[] b) {
        if (b == null || b.length < 12) return false;
        boolean jpeg = (b[0] & 0xFF) == 0xFF && (b[1] & 0xFF) == 0xD8 && (b[2] & 0xFF) == 0xFF;
        boolean png = (b[0] & 0xFF) == 0x89 && b[1] == 'P' && b[2] == 'N' && b[3] == 'G';
        boolean gif = b[0] == 'G' && b[1] == 'I' && b[2] == 'F' && b[3] == '8';
        boolean webp = b[0] == 'R' && b[1] == 'I' && b[2] == 'F' && b[3] == 'F'
                && b[8] == 'W' && b[9] == 'E' && b[10] == 'B' && b[11] == 'P';
        return jpeg || png || gif || webp;
    }
}
