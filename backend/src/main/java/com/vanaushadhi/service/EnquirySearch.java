package com.vanaushadhi.service;

import com.vanaushadhi.entity.Enquiry;
import com.vanaushadhi.entity.EnquiryStatus;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/**
 * Admin enquiry list ke filters.
 *
 * @param q        search text
 * @param field    all | name | email | phone | subject | message | product
 * @param statuses NEW, CONTACTED... (khaali = sab)
 * @param subject  exact subject ("(No subject)" = khaali subject)
 * @param contact  "" | email | phone | both | no-phone
 * @param from     is din se (inclusive)
 * @param to       is din tak (inclusive)
 * @param productId sirf is product ki enquiries
 */
public record EnquirySearch(
        String q,
        String field,
        List<EnquiryStatus> statuses,
        String subject,
        String contact,
        LocalDate from,
        LocalDate to,
        Long productId) {

    public static final String NO_SUBJECT = "(No subject)";

    public Specification<Enquiry> toSpecification() {
        return (root, query, cb) -> {
            List<Predicate> all = new ArrayList<>();

            if (statuses != null && !statuses.isEmpty()) {
                all.add(root.get("status").in(statuses));
            }

            if (from != null) {
                all.add(cb.greaterThanOrEqualTo(root.get("createdAt"), from.atStartOfDay()));
            }
            if (to != null) {
                all.add(cb.lessThan(root.get("createdAt"), to.plusDays(1).atStartOfDay()));
            }

            if (subject != null && !subject.isBlank()) {
                if (NO_SUBJECT.equals(subject)) {
                    all.add(cb.or(cb.isNull(root.get("subject")), cb.equal(cb.trim(root.get("subject")), "")));
                } else {
                    all.add(cb.equal(root.get("subject"), subject));
                }
            }

            if (productId != null) {
                all.add(cb.equal(root.get("productId"), productId));
            }

            if (contact != null) {
                var phoneFilled = cb.and(cb.isNotNull(root.get("phone")), cb.notEqual(cb.trim(root.get("phone")), ""));
                var emailFilled = cb.and(cb.isNotNull(root.get("email")), cb.notEqual(cb.trim(root.get("email")), ""));
                switch (contact) {
                    case "email" -> all.add(emailFilled);
                    case "phone" -> all.add(phoneFilled);
                    case "both" -> all.add(cb.and(emailFilled, phoneFilled));
                    case "no-phone" -> all.add(cb.not(phoneFilled));
                    default -> { }
                }
            }

            if (q != null && !q.isBlank()) {
                // '!' escape character: MySQL mein backslash string ke andar khud escape hota hai
                String like = "%" + q.trim().toLowerCase(Locale.ROOT)
                        .replace("!", "!!").replace("%", "!%").replace("_", "!_") + "%";
                List<String> fields = switch (field == null ? "all" : field) {
                    case "name" -> List.of("name");
                    case "email" -> List.of("email");
                    case "phone" -> List.of("phone");
                    case "subject" -> List.of("subject");
                    case "message" -> List.of("message");
                    case "product" -> List.of("productName");
                    default -> List.of("name", "email", "phone", "subject", "message", "productName", "adminNotes");
                };
                List<Predicate> any = new ArrayList<>();
                for (String f : fields) {
                    any.add(cb.like(cb.lower(root.get(f)), like, '!'));
                }
                all.add(cb.or(any.toArray(new Predicate[0])));
            }

            return cb.and(all.toArray(new Predicate[0]));
        };
    }

    /** sort = newest | oldest | name-asc | name-desc | subject-asc | status */
    public static Sort sortOf(String sort) {
        Sort byNewest = Sort.by(Sort.Direction.DESC, "createdAt").and(Sort.by(Sort.Direction.DESC, "id"));
        return switch (sort == null ? "newest" : sort) {
            case "oldest" -> Sort.by(Sort.Direction.ASC, "createdAt").and(Sort.by(Sort.Direction.ASC, "id"));
            case "name-asc" -> Sort.by(Sort.Direction.ASC, "name").and(byNewest);
            case "name-desc" -> Sort.by(Sort.Direction.DESC, "name").and(byNewest);
            case "subject-asc" -> Sort.by(Sort.Direction.ASC, "subject").and(byNewest);
            case "status" -> Sort.by(Sort.Direction.ASC, "status").and(byNewest);
            default -> byNewest;
        };
    }
}
