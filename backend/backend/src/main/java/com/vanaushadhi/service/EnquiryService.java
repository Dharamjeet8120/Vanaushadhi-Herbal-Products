package com.vanaushadhi.service;

import com.vanaushadhi.dto.EnquiryRequestDTO;
import com.vanaushadhi.dto.EnquiryUpdateDTO;
import com.vanaushadhi.dto.PageResponse;
import com.vanaushadhi.entity.Enquiry;
import com.vanaushadhi.entity.EnquiryStatus;
import com.vanaushadhi.repository.EnquiryRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.NoSuchElementException;
import java.util.Objects;

@Service
public class EnquiryService {

    private static final Logger log = LoggerFactory.getLogger(EnquiryService.class);
    public static final int MAX_PAGE_SIZE = 200;
    public static final int MAX_EXPORT = 10_000;

    private final EnquiryRepository repo;
    private final NotificationService notifications;

    public EnquiryService(EnquiryRepository repo, NotificationService notifications) {
        this.repo = repo;
        this.notifications = notifications;
    }

    /** Website form se. Honeypot bhara ho to chupchaap ignore (bot ko pata na chale). */
    public Enquiry submit(EnquiryRequestDTO d) {
        if (d.getWebsite() != null && !d.getWebsite().isBlank()) {
            log.info("Spam enquiry ignored (honeypot filled) from {}", d.getEmail());
            Enquiry fake = new Enquiry();
            fake.setName(d.getName());
            return fake;
        }

        Enquiry e = new Enquiry();
        e.setName(d.getName().trim());
        e.setEmail(d.getEmail().trim());
        e.setPhone(SlugUtil.clean(d.getPhone()));
        e.setSubject(SlugUtil.clean(d.getSubject()));
        e.setMessage(d.getMessage().trim());
        e.setProductId(d.getProductId());
        e.setProductName(SlugUtil.clean(d.getProductName()));
        e.setSourcePage(SlugUtil.clean(d.getSourcePage()));
        e.setStatus(EnquiryStatus.NEW);
        Enquiry saved = repo.save(e);

        notifications.enquiryReceived(saved);
        return saved;
    }

    public List<Enquiry> all() {
        return repo.findAllByOrderByCreatedAtDesc();
    }

    public PageResponse<Enquiry> search(EnquirySearch filter, String sort, int page, int size) {
        int safeSize = Math.min(Math.max(size, 1), MAX_PAGE_SIZE);
        int safePage = Math.max(page, 1) - 1;
        var result = repo.findAll(filter.toSpecification(), PageRequest.of(safePage, safeSize, EnquirySearch.sortOf(sort)));

        // Page number zyada ho gaya (jaise delete ke baad) to aakhri page do
        if (result.getContent().isEmpty() && safePage > 0 && result.getTotalPages() > 0) {
            result = repo.findAll(filter.toSpecification(),
                    PageRequest.of(result.getTotalPages() - 1, safeSize, EnquirySearch.sortOf(sort)));
        }
        return PageResponse.of(result);
    }

    public List<Enquiry> export(EnquirySearch filter, String sort) {
        return repo.findAll(filter.toSpecification(), PageRequest.of(0, MAX_EXPORT, EnquirySearch.sortOf(sort)))
                .getContent();
    }

    /** Dashboard / tabs ke numbers. */
    public Map<String, Object> stats() {
        LocalDate today = LocalDate.now();
        Map<String, Long> byStatus = new LinkedHashMap<>();
        for (EnquiryStatus s : EnquiryStatus.values()) {
            byStatus.put(s.name(), repo.count(statusIs(s)));
        }

        Map<String, Object> stats = new LinkedHashMap<>();
        stats.put("total", repo.count());
        stats.put("byStatus", byStatus);
        stats.put("today", repo.count(createdSince(today.atStartOfDay())));
        stats.put("week", repo.count(createdSince(today.minusDays(6).atStartOfDay())));
        stats.put("month", repo.count(createdSince(today.withDayOfMonth(1).atStartOfDay())));
        return stats;
    }

    public List<Map<String, Object>> subjects() {
        List<Map<String, Object>> list = new ArrayList<>();
        Map<String, Long> merged = new LinkedHashMap<>();
        for (Object[] row : repo.countPerSubject()) {
            String name = row[0] == null || ((String) row[0]).isBlank() ? EnquirySearch.NO_SUBJECT : (String) row[0];
            merged.merge(name, ((Number) row[1]).longValue(), Long::sum);
        }
        merged.forEach((name, count) -> list.add(Map.of("name", name, "count", count)));
        return list;
    }

    public Enquiry get(Long id) {
        return repo.findById(id).orElseThrow(() -> new NoSuchElementException("Enquiry not found"));
    }

    /** Status aur/ya notes update. */
    public Enquiry update(Long id, EnquiryUpdateDTO d) {
        Enquiry e = get(id);
        if (d.getStatus() != null && d.getStatus() != e.getStatus()) {
            e.setStatus(d.getStatus());
            e.setStatusUpdatedAt(LocalDateTime.now());
        }
        if (d.getAdminNotes() != null) {
            e.setAdminNotes(SlugUtil.clean(d.getAdminNotes()));
        }
        return repo.save(e);
    }

    public void delete(Long id) {
        repo.delete(get(id));
    }

    /** action = status (value = NEW / CONTACTED / ...) | delete */
    @Transactional
    public Map<String, Object> bulk(List<Long> ids, String action, String value) {
        String a = action == null ? "" : action.trim().toLowerCase(Locale.ROOT);
        EnquiryStatus status = null;
        if ("status".equals(a)) {
            try {
                status = EnquiryStatus.valueOf(value == null ? "" : value.trim().toUpperCase(Locale.ROOT));
            } catch (IllegalArgumentException ex) {
                throw new IllegalArgumentException("Invalid status: " + value);
            }
        } else if (!"delete".equals(a)) {
            throw new IllegalArgumentException("action must be status or delete");
        }

        int done = 0;
        List<Long> notFound = new ArrayList<>();
        for (Long id : ids.stream().filter(Objects::nonNull).distinct().toList()) {
            var found = repo.findById(id);
            if (found.isEmpty()) {
                notFound.add(id);
                continue;
            }
            Enquiry e = found.get();
            if (status == null) {
                repo.delete(e);
            } else if (e.getStatus() != status) {
                e.setStatus(status);
                e.setStatusUpdatedAt(LocalDateTime.now());
                repo.save(e);
            }
            done++;
        }
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("updated", done);
        result.put("notFound", notFound);
        return result;
    }

    // ---------- small specs ----------
    private static Specification<Enquiry> statusIs(EnquiryStatus s) {
        return (root, q, cb) -> cb.equal(root.get("status"), s);
    }

    private static Specification<Enquiry> createdSince(LocalDateTime from) {
        return (root, q, cb) -> cb.greaterThanOrEqualTo(root.get("createdAt"), from);
    }

    /** Controller ke liye helper: "NEW,QUOTED" -> list */
    public static List<EnquiryStatus> parseStatuses(String csv) {
        List<EnquiryStatus> list = new ArrayList<>();
        if (csv == null || csv.isBlank()) return list;
        for (String part : csv.split(",")) {
            String p = part.trim().toUpperCase(Locale.ROOT);
            if (p.isEmpty()) continue;
            try {
                list.add(EnquiryStatus.valueOf(p));
            } catch (IllegalArgumentException ex) {
                throw new IllegalArgumentException("Invalid status: " + part);
            }
        }
        return list;
    }

}
