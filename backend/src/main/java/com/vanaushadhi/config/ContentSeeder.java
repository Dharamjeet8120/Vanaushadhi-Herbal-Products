package com.vanaushadhi.config;

import com.vanaushadhi.entity.ContentItem;
import com.vanaushadhi.entity.ContentType;
import com.vanaushadhi.entity.Product;
import com.vanaushadhi.repository.ContentItemRepository;
import com.vanaushadhi.repository.ProductRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;
import org.springframework.transaction.support.TransactionTemplate;

import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/**
 * Sirf pehli baar (admin mein shuruaati content ho, khaali na dikhe):
 * 1. FAQ table khaali ho -> website ke default FAQs daal do.
 * 2. Kisi product par "Herb Guide" setting abhi tak set nahi hui -> jin products ka naam
 *    neeche ki herb list se milta hai unhe guide mein on karke rang/note bhar do, baaki off.
 * Uske baad sab kuch admin panel se badalta hai — yeh code dobara kuch overwrite nahi karta.
 */
@Configuration
public class ContentSeeder {

    private static final Logger log = LoggerFactory.getLogger(ContentSeeder.class);

    // group, question, answer
    private static final String[][] FAQS = {
            {"Ordering", "How do I get a price quote?", "Send us the product name, quantity, packaging preference and destination country through the contact form, email or WhatsApp. We reply with availability, specification and a quotation."},
            {"Ordering", "Is there a minimum order quantity?", "It depends on the product and packaging. We are happy to discuss trial quantities for new buyers — tell us the quantity you have in mind and we will confirm what is possible."},
            {"Ordering", "Can I get a sample before ordering?", "Ask us about samples for the product you are interested in. Sample availability and any courier cost are confirmed together with your enquiry."},
            {"Ordering", "How long does it take to prepare an order?", "Preparation time depends on the product, quantity and packaging. We confirm the expected dispatch time with your quotation."},
            {"Products & quality", "Do your powders contain additives?", "Single-herb powders are supplied as the pure herb, without added fillers, colours or chemicals. Blends are made only to the formula you ask for."},
            {"Products & quality", "Can you supply a specific mesh size or colour?", "Yes. Particle size, colour range and other parameters are agreed with you before production, and each lot is checked against that specification."},
            {"Products & quality", "Can you share test reports or documents?", "Tell us which documents your market or customer requires. We will confirm what can be provided for the product before you place the order."},
            {"Products & quality", "How should herbal powders be stored?", "Keep them in a cool, dry place away from direct sunlight, heat and moisture, with the packaging sealed when not in use."},
            {"Shipping & payment", "Which countries do you ship to?", "We ship to buyers worldwide. Share your destination country and we will advise on the best shipping option and the documents needed."},
            {"Shipping & payment", "Do you ship by sea or by air?", "Smaller quantities usually go by air or courier, larger quantities by sea. We suggest the option that suits your quantity, timeline and budget."},
            {"Shipping & payment", "What are the payment terms?", "Payment terms are agreed per order and are stated clearly in the quotation before you confirm."},
            {"OEM & private label", "Can you pack products under my brand?", "Yes. We offer private label and OEM supply — share your brand name, label artwork and pack size, and we will work out the details with you."},
            {"OEM & private label", "Can you make a custom herbal blend?", "Send us your blend formula or requirement. We will check the ingredients and confirm whether we can produce it to your specification."},
            {"OEM & private label", "Do you help with label text?", "We can share product information such as botanical name and ingredients for your label. Final label claims and compliance for your market remain your responsibility."},
    };

    // product name, herb name, powder colour, part used, uses (comma), guide note
    private static final String[][] HERBS = {
            {"Henna Powder", "Henna", "Green to khaki green", "Leaves", "Natural hair colour (red–orange tones), Mehndi / body art, Base for herbal hair-colour blends, Hair conditioning packs", "Henna leaves contain lawsone, a natural pigment that binds to keratin. Dried, finely sifted henna powder has been used across India, the Middle East and North Africa for centuries for hair colour and body art."},
            {"Indigo Powder", "Indigo", "Blue-green to dark green", "Leaves", "Brown to black hair colour with henna, Natural textile and yarn dye, Natural colourant in soaps", "Indigo leaf powder gives blue tones. Used after or mixed with henna, it produces brown to black hair shades without synthetic dyes. It is also one of the world's oldest textile dyes."},
            {"Amla Powder", "Amla", "Light brown to brownish green", "Fruit", "Hair packs and hair oils, Mixed with henna to adjust tone, Ayurvedic formulations, Herbal cosmetic blends", "Amla, or Indian gooseberry, is one of the best-known fruits in Ayurveda and one of the three fruits in Triphala. The dried fruit powder is widely used in hair care and herbal formulations."},
            {"Reetha Powder", "Reetha", "Light brown", "Fruit shell (soapnut)", "Herbal hair wash powders, Natural shampoos and cleansers, Natural laundry and jewellery cleaning", "Reetha (soapnut) shells are rich in natural saponins that foam in water, which is why they have long been used as a gentle, plant-based cleanser for hair, fabric and household use."},
            {"Shikakai Powder", "Shikakai", "Brown", "Pods", "Traditional hair cleanser, Herbal shampoo blends with reetha and amla, Scalp care products", "Shikakai, meaning 'fruit for hair', is a traditional Indian hair-wash ingredient. Its pods contain mild natural saponins and are commonly blended with reetha and amla."},
            {"Neem Powder", "Neem", "Green to olive green", "Leaves", "Face packs and skincare, Herbal soaps, Hair and scalp care, Botanical ingredient in cosmetics", "Neem is one of the most widely used trees in Indian tradition. Neem leaf powder is popular in face packs, soaps and scalp-care products."},
            {"Bhringraj Powder", "Bhringraj", "Dark green", "Leaves / aerial parts", "Hair oils, Hair packs, Ayurvedic hair-care formulations", "Known in Ayurveda as 'king of hair', bhringraj is a classic ingredient in traditional hair oils and hair packs."},
            {"Brahmi Powder", "Brahmi", "Green to greenish brown", "Aerial parts", "Herbal hair oils, Ayurvedic formulations, Herbal blends", "Brahmi is a small creeping herb that grows in wet areas and is a well-known ingredient in traditional Ayurvedic preparations and hair oils."},
            {"Moringa Powder", "Moringa", "Bright green", "Leaves", "Food and nutrition products, Cosmetic face packs, Herbal blends", "Moringa leaves are dried and milled into a bright green powder used in food products, nutrition blends and cosmetics."},
            {"Tulsi Powder", "Tulsi", "Green to brownish green", "Leaves", "Herbal tea blends, Face packs, Ayurvedic formulations", "Tulsi, or holy basil, is a sacred plant in Indian homes and a common ingredient in herbal teas, face packs and traditional preparations."},
            {"Ashwagandha Powder", "Ashwagandha", "Light brown to cream", "Root", "Ayurvedic formulations, Raw material for supplements, Herbal blends", "Ashwagandha root is one of the most widely traded Ayurvedic herbs, supplied as powder to manufacturers of herbal products and supplements."},
            {"Hibiscus Powder", "Hibiscus", "Reddish pink to maroon", "Flowers / leaves", "Hair packs and conditioners, Natural colour in cosmetics, Herbal hair oils", "Hibiscus flowers and leaves are a traditional hair-care ingredient in India, used in hair packs and oils, and add a natural reddish colour to cosmetics."},
    };

    @Bean
    @Order(20)
    CommandLineRunner seedContent(ContentItemRepository content, ProductRepository products, TransactionTemplate tx) {
        // Do alag transactions + try/catch: koi ek step fail ho to bhi app start ho jaye
        return args -> {
            try {
                tx.executeWithoutResult(status -> seedFaqs(content));
            } catch (Exception ex) {
                log.warn("Default FAQs add nahi hue: {}", ex.getMessage());
            }
            try {
                tx.executeWithoutResult(status -> seedHerbGuide(products));
            } catch (Exception ex) {
                log.warn("Herb Guide setup skip hua: {}", ex.getMessage());
            }
        };
    }

    private void seedFaqs(ContentItemRepository content) {
        if (content.countByType(ContentType.FAQ) > 0) return;
        for (int i = 0; i < FAQS.length; i++) {
            content.save(new ContentItem(ContentType.FAQ, FAQS[i][0], FAQS[i][1], FAQS[i][2], i + 1));
        }
        log.info("Added {} default FAQs.", FAQS.length);
    }

    private void seedHerbGuide(ProductRepository products) {
        if (products.countByShowInHerbGuideIsNotNull() > 0 || products.count() == 0) return;

        Map<String, String[]> byName = new HashMap<>();
        for (String[] h : HERBS) byName.put(h[0].toLowerCase(Locale.ROOT), h);

        int added = 0;
        for (Product p : products.findAll()) {
            String[] h = byName.get(p.getName() == null ? "" : p.getName().trim().toLowerCase(Locale.ROOT));
            if (h == null) {
                p.setShowInHerbGuide(false);
            } else {
                p.setShowInHerbGuide(true);
                if (blank(p.getHerbName())) p.setHerbName(h[1]);
                if (blank(p.getHerbColor())) p.setHerbColor(h[2]);
                if (blank(p.getPlantPartUsed())) p.setPlantPartUsed(h[3]);
                if (blank(p.getApplications())) p.setApplications(h[4]);
                if (blank(p.getHerbNote())) p.setHerbNote(h[5]);
                added++;
            }
            products.save(p);
        }
        log.info("Herb Guide: {} product(s) added to the guide.", added);
    }

    private static boolean blank(String s) {
        return s == null || s.isBlank();
    }
}
