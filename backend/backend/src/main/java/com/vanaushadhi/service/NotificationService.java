package com.vanaushadhi.service;

import com.vanaushadhi.entity.Enquiry;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.format.DateTimeFormatter;

/**
 * Nayi enquiry aane par email.
 * - Admin ko alert (APP_MAIL_ENABLED=true + APP_MAIL_ADMIN_TO)
 * - Customer ko "thank you" (APP_MAIL_CUSTOMER_ACK=true)
 * SMTP set na ho ya email fail ho to bhi enquiry save rehti hai — sirf log mein warning aati hai.
 * @Async: website ko email bhejne ka wait nahi karna padta.
 */
@Service
public class NotificationService {

    private static final Logger log = LoggerFactory.getLogger(NotificationService.class);
    private static final DateTimeFormatter WHEN = DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm a");

    private final ObjectProvider<JavaMailSender> mailSender;

    @Value("${app.mail.enabled:false}") private boolean enabled;
    @Value("${app.mail.from:}") private String from;
    @Value("${app.mail.admin-to:}") private String adminTo;
    @Value("${app.mail.customer-ack:false}") private boolean customerAck;
    @Value("${app.mail.company-name:RS Vediq International}") private String company;
    @Value("${app.mail.admin-url:http://localhost:5174}") private String adminUrl;

    public NotificationService(ObjectProvider<JavaMailSender> mailSender) {
        this.mailSender = mailSender;
    }

    @Async
    public void enquiryReceived(Enquiry e) {
        if (!enabled) return;
        JavaMailSender sender = mailSender.getIfAvailable();
        if (sender == null) {
            log.warn("app.mail.enabled=true par SMTP (spring.mail.host) set nahi hai — email nahi gaya.");
            return;
        }

        if (!adminTo.isBlank()) {
            send(sender, adminTo, "New enquiry: " + nz(e.getSubject(), e.getName()), adminBody(e), e.getEmail());
        }
        if (customerAck && e.getEmail() != null && !e.getEmail().isBlank()) {
            send(sender, e.getEmail(), "We received your enquiry – " + company, customerBody(e), null);
        }
    }

    private void send(JavaMailSender sender, String to, String subject, String body, String replyTo) {
        try {
            SimpleMailMessage m = new SimpleMailMessage();
            if (!from.isBlank()) m.setFrom(from);
            m.setTo(to.split("\\s*,\\s*"));
            if (replyTo != null && !replyTo.isBlank()) m.setReplyTo(replyTo);
            m.setSubject(subject.length() > 200 ? subject.substring(0, 200) : subject);
            m.setText(body);
            sender.send(m);
        } catch (Exception ex) {
            log.warn("Enquiry email nahi gaya ({}): {}", to, ex.getMessage());
        }
    }

    private String adminBody(Enquiry e) {
        return "A new enquiry was submitted on the website.\n\n"
                + "Name:    " + nz(e.getName(), "-") + "\n"
                + "Email:   " + nz(e.getEmail(), "-") + "\n"
                + "Phone:   " + nz(e.getPhone(), "-") + "\n"
                + "Subject: " + nz(e.getSubject(), "-") + "\n"
                + (e.getProductName() != null ? "Product: " + e.getProductName() + "\n" : "")
                + "Time:    " + (e.getCreatedAt() == null ? "-" : e.getCreatedAt().format(WHEN)) + "\n\n"
                + "Message:\n" + nz(e.getMessage(), "-") + "\n\n"
                + "Open admin panel: " + adminUrl + "/enquiries\n";
    }

    private String customerBody(Enquiry e) {
        return "Dear " + nz(e.getName(), "Customer") + ",\n\n"
                + "Thank you for contacting " + company + ". We have received your enquiry"
                + (e.getProductName() != null ? " about " + e.getProductName() : "")
                + " and our team will get back to you shortly.\n\n"
                + "Your message:\n" + nz(e.getMessage(), "") + "\n\n"
                + "Regards,\n" + company + "\n";
    }

    private static String nz(String value, String fallback) {
        return value == null || value.isBlank() ? fallback : value;
    }
}
