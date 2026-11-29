package com.vanaushadhi.controller;

import com.vanaushadhi.dto.EnquiryRequestDTO;
import com.vanaushadhi.dto.EnquiryUpdateDTO;
import com.vanaushadhi.dto.IdsActionDTO;
import com.vanaushadhi.dto.PageResponse;
import com.vanaushadhi.entity.Enquiry;
import com.vanaushadhi.service.EnquiryRateLimiter;
import com.vanaushadhi.service.EnquirySearch;
import com.vanaushadhi.service.EnquiryService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/enquiries")
public class EnquiryController {

    private final EnquiryService service;
    private final EnquiryRateLimiter rateLimiter;

    public EnquiryController(EnquiryService service, EnquiryRateLimiter rateLimiter) {
        this.service = service;
        this.rateLimiter = rateLimiter;
    }

    // ---------- public ----------
    @PostMapping
    public ResponseEntity<Map<String, Object>> submit(@Valid @RequestBody EnquiryRequestDTO dto, HttpServletRequest request) {
        rateLimiter.check(request);
        Enquiry saved = service.submit(dto);
        // Website ko sirf confirmation chahiye — poora record (notes/status) public nahi bhejte.
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "ok", true,
                "id", saved.getId() == null ? 0 : saved.getId(),
                "message", "Thank you. Your enquiry has been received."));
    }

    // ---------- admin ----------
    /** Purana endpoint (poori list) — backward compatibility ke liye. */
    @GetMapping
    public List<Enquiry> all() {
        return service.all();
    }

    /**
     * Server-side search + paging.
     * GET /api/enquiries/admin/search?q=&field=all&status=NEW,QUOTED&subject=&contact=&from=2026-11-01&to=2026-11-29
     *     &productId=&sort=newest&page=1&size=25
     */
    @GetMapping("/admin/search")
    public PageResponse<Enquiry> search(
            @RequestParam(required = false) String q,
            @RequestParam(defaultValue = "all") String field,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String subject,
            @RequestParam(required = false) String contact,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
            @RequestParam(required = false) Long productId,
            @RequestParam(defaultValue = "newest") String sort,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "25") int size) {
        var filter = new EnquirySearch(q, field, EnquiryService.parseStatuses(status), subject, contact, from, to, productId);
        return service.search(filter, sort, page, size);
    }

    /** Same filters, poori list (max 10,000) — CSV export ke liye. */
    @GetMapping("/admin/export")
    public List<Enquiry> export(
            @RequestParam(required = false) String q,
            @RequestParam(defaultValue = "all") String field,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String subject,
            @RequestParam(required = false) String contact,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
            @RequestParam(required = false) Long productId,
            @RequestParam(defaultValue = "newest") String sort) {
        var filter = new EnquirySearch(q, field, EnquiryService.parseStatuses(status), subject, contact, from, to, productId);
        return service.export(filter, sort);
    }

    @GetMapping("/admin/stats")
    public Map<String, Object> stats() {
        return service.stats();
    }

    @GetMapping("/admin/subjects")
    public List<Map<String, Object>> subjects() {
        return service.subjects();
    }

    @PostMapping("/admin/bulk")
    public Map<String, Object> bulk(@Valid @RequestBody IdsActionDTO dto) {
        return service.bulk(dto.getIds(), dto.getAction(), dto.getValue());
    }

    @GetMapping("/{id}")
    public Enquiry get(@PathVariable Long id) {
        return service.get(id);
    }

    /** { "status": "CONTACTED", "adminNotes": "Called, sending quote" } */
    @PatchMapping("/{id}")
    public Enquiry update(@PathVariable Long id, @Valid @RequestBody EnquiryUpdateDTO dto) {
        return service.update(id, dto);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
