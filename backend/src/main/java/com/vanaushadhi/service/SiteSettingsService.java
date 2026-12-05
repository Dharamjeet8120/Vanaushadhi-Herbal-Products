package com.vanaushadhi.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.vanaushadhi.dto.SiteSettingsDTO;
import com.vanaushadhi.entity.SiteSettings;
import com.vanaushadhi.repository.SiteSettingsRepository;

@Service
public class SiteSettingsService {

    private final SiteSettingsRepository repo;

    public SiteSettingsService(SiteSettingsRepository repo) {
        this.repo = repo;
    }

    /** Pehli baar company ki asli details (visiting card / board wali) bhar deta hai. */
    public static SiteSettings defaults() {
        SiteSettings s = new SiteSettings();
        s.setCompanyName("RS Vediq International");
        s.setTagline("Global Trade Endless Possibilities");
        s.setAddress("Office No. 06, 1st Floor, Mukundam Muni Ram Complex, Sector Pi-1, Achhar, Greater Noida, Gautam Buddha Nagar, Uttar Pradesh 201306, India");
        s.setPhone("8130014332");
        s.setWhatsapp("8130014332");
        s.setEmail("rsvediq2020@gmail.com");
        s.setWorkingHours("Mon – Sat, 10:00 AM – 6:00 PM");
        s.setShowMap(true);
        return s;
    }

    /**
     * Admin poora <iframe ...> paste kare ya sirf link — dono se src nikalta hai.
     * Sirf Google Maps ke https links maane jaate hain (kisi aur site ka page website mein na khule).
     */
    static String embedSrc(String raw) {
        String v = SlugUtil.clean(raw);
        if (v == null) return null;
        java.util.regex.Matcher m = java.util.regex.Pattern.compile("src=[\"']([^\"']+)[\"']").matcher(v);
        if (m.find()) v = m.group(1);
        v = v.replace("&amp;", "&").trim();
        boolean google = v.startsWith("https://www.google.com/maps") || v.startsWith("https://maps.google.com/")
                || v.startsWith("https://www.google.co.in/maps");
        if (!google) {
            throw new IllegalArgumentException(
                    "Map embed mein Google Maps ka 'Embed a map' wala link daalein (https://www.google.com/maps/embed?...).");
        }
        return v;
    }

    @Transactional
    public SiteSettings get() {
        return repo.findById(1L).orElseGet(() -> repo.save(defaults()));
    }

    @Transactional
    public SiteSettings update(SiteSettingsDTO d) {
        SiteSettings s = get();
        s.setCompanyName(d.getCompanyName().trim());
        s.setTagline(SlugUtil.clean(d.getTagline()));
        s.setAddress(SlugUtil.clean(d.getAddress()));
        s.setPhone(SlugUtil.clean(d.getPhone()));
        s.setAlternatePhone(SlugUtil.clean(d.getAlternatePhone()));
        s.setWhatsapp(SlugUtil.clean(d.getWhatsapp()));
        s.setEmail(SlugUtil.clean(d.getEmail()));
        s.setWorkingHours(SlugUtil.clean(d.getWorkingHours()));
        s.setMapUrl(SlugUtil.clean(d.getMapUrl()));
        s.setShowMap(d.getShowMap() == null || d.getShowMap());
        s.setMapEmbedUrl(embedSrc(d.getMapEmbedUrl()));
        s.setGstNumber(SlugUtil.clean(d.getGstNumber()));
        s.setIecNumber(SlugUtil.clean(d.getIecNumber()));
        return repo.save(s);
    }
}
