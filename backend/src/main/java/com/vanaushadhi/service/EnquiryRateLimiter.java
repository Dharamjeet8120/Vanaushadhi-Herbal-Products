package com.vanaushadhi.service;

import com.vanaushadhi.exception.TooManyRequestsException;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Spam se bachav: ek IP se `app.enquiry.max-per-window` se zyada enquiries
 * `app.enquiry.window-minutes` ke andar nahi aa sakti (default 5 per 10 min).
 * Memory mein hai — server restart par reset. Ek server ke liye kaafi hai.
 */
@Component
public class EnquiryRateLimiter {

    private final Map<String, Deque<Long>> hits = new ConcurrentHashMap<>();

    @Value("${app.enquiry.max-per-window:5}") private int maxPerWindow;
    @Value("${app.enquiry.window-minutes:10}") private int windowMinutes;
    @Value("${app.enquiry.trust-proxy:false}") private boolean trustProxy;

    public void check(HttpServletRequest request) {
        if (maxPerWindow <= 0) return;

        String ip = clientIp(request);
        long now = System.currentTimeMillis();
        long windowMs = windowMinutes * 60_000L;

        Deque<Long> times = hits.computeIfAbsent(ip, k -> new ArrayDeque<>());
        synchronized (times) {
            while (!times.isEmpty() && now - times.peekFirst() > windowMs) {
                times.pollFirst();
            }
            if (times.size() >= maxPerWindow) {
                throw new TooManyRequestsException("Bahut saari enquiries bheji gayi hain. Thodi der baad try karein.");
            }
            times.addLast(now);
        }

        if (hits.size() > 10_000) {
            hits.entrySet().removeIf(entry -> {
                synchronized (entry.getValue()) {
                    Long last = entry.getValue().peekLast();
                    return last == null || now - last > windowMs;
                }
            });
        }
    }

    private String clientIp(HttpServletRequest request) {
        if (trustProxy) {
            String forwarded = request.getHeader("X-Forwarded-For");
            if (forwarded != null && !forwarded.isBlank()) {
                return forwarded.split(",")[0].trim();
            }
        }
        return request.getRemoteAddr();
    }
}
