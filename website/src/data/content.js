export const VISION =
  "To become a global leader in Ayurvedic and natural wellness exports, known for quality, sustainability and innovation.";
export const MISSION =
  "To deliver wellness products that respect tradition, use modern science, and help people live healthier lives.";

export const VALUES = [
  { title: "Integrity", text: "Honest, transparent and responsible in every deal.", icon: ["M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z", "M9 12l2 2 4-4"] },
  { title: "Quality", text: "Premium products and dependable export service.", icon: ["M12 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10z", "M9 14l-2 7 5-3 5 3-2-7"] },
  { title: "Customer focus", text: "We learn what you need and build lasting relationships.", icon: ["M9 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z", "M17 6.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z", "M3 20c0-3.5 3-6 6-6s6 2.5 6 6M15 14.5c3 0 6 1.5 6 5.5"] },
  { title: "Sustainability", text: "Environmentally conscious choices and responsible wellness.", icon: ["M5 19c0-9 5-14 15-14 0 10-5 15-14 15", "M5 19c3-5 6-8 10-10"] },
];

export const STEPS = [
  { title: "Send your enquiry", text: "Tell us the product, quantity and destination country." },
  { title: "Confirm requirements", text: "We confirm availability, specification and pack size with you." },
  { title: "Order preparation", text: "We prepare your order and the export documents." },
  { title: "Shipment", text: "Your order is dispatched to your destination." },
];

export const OEM_POINTS = [
  "Your brand name and label",
  "Pack sizes to suit your market",
  "Bulk and small-batch orders",
];

/* ==========================================================================
   Extra website content.
   Sab text yahin se badlein — pages yahin se padhte hain.
   ========================================================================== */

// Hero ke neeche chhoti si "highlights" patti
export const HIGHLIGHTS = [
  { title: "Bulk & trial orders", text: "From sample-size trials to full container loads." },
  { title: "Custom packaging", text: "Bulk bags, pouches or your own private label." },
  { title: "Export paperwork", text: "We prepare the documents your shipment needs." },
  { title: "Direct communication", text: "Talk to the people who prepare your order." },
];

// Aapke certificates / registrations (jaise IEC, FSSAI, GMP, ISO, APEDA...).
// Sirf wahi likhein jo aapke paas sach mein hain — khaali list ho to website par section nahi dikhega.
// Example: { name: "IEC", text: "Importer-Exporter Code registered with DGFT" }
export const CERTIFICATIONS = [];

export const WHY_US = [
  {
    title: "Sourced at origin",
    text: "Herbs are sourced from growing regions in India, so we know where your material comes from and can plan supply around the harvest season.",
    icon: ["M11 20A7 7 0 0 1 4 13c0-6 6-9 16-9 0 10-3 16-9 16Z", "M4 20c4-4 7-6 11-8"],
  },
  {
    title: "Specification first",
    text: "Before you order, we agree the specification in writing — particle size, colour, moisture, packing — so there are no surprises on arrival.",
    icon: ["M9 3h6l1 3H8z", "M6 6h12v15H6z", "M9 12l2 2 4-4"],
  },
  {
    title: "Packed for the journey",
    text: "Lined, sealed packaging chosen for the product and the route, to protect powders from moisture and contamination in transit.",
    icon: ["M21 8 12 3 3 8l9 5 9-5Z", "M3 8v8l9 5 9-5V8", "M12 13v8"],
  },
  {
    title: "Your label, your market",
    text: "Private label and OEM supply with pack sizes and labelling suited to the market you sell in.",
    icon: ["M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z", "M7.5 7.5h.01"],
  },
  {
    title: "Clear, quick replies",
    text: "One point of contact for quotes, specifications and shipping updates — by email, phone or WhatsApp.",
    icon: ["M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z", "M8.5 11h7M8.5 14h4"],
  },
  {
    title: "Flexible quantities",
    text: "Start with a trial quantity to test the material in your product, then scale up to regular bulk supply.",
    icon: ["M4 20V10M10 20V4M16 20v-7M22 20H2"],
  },
];

// Industries / applications (Industries page + Home)
export const INDUSTRIES = [
  {
    slug: "hair-care",
    title: "Hair care & hair colour",
    short: "Natural hair colour, hair packs, cleansers and hair-oil infusions.",
    text: "Henna and indigo are the base of plant-based hair colour blends, while amla, bhringraj, brahmi, hibiscus, reetha and shikakai are widely used in hair packs, herbal shampoos and infused hair oils.",
    uses: ["Henna & indigo hair colour", "Herbal hair packs & masks", "Powder shampoos & cleansers", "Infused hair oils"],
    herbs: ["Henna Powder", "Indigo Powder", "Amla Powder", "Bhringraj Powder", "Reetha Powder", "Shikakai Powder"],
  },
  {
    slug: "skin-care",
    title: "Cosmetics & skin care",
    short: "Face packs, ubtans, scrubs and botanical additions to creams.",
    text: "Fine herbal powders such as neem, tulsi, moringa and multani-style blends are used by cosmetic brands in face packs, ubtan mixes, scrubs, and as botanical ingredients in creams and serums.",
    uses: ["Face packs & ubtan", "Scrubs & masks", "Botanical ingredients for creams", "Natural colourants"],
    herbs: ["Neem Powder", "Tulsi Powder", "Moringa Powder"],
  },
  {
    slug: "soap-bath",
    title: "Soaps & bath products",
    short: "Natural colour, texture and botanicals for handmade and commercial soaps.",
    text: "Soap makers use herbal powders for natural colour and gentle exfoliation, and reetha and shikakai for their natural saponin content in cleansing products.",
    uses: ["Handmade & cold-process soap", "Bath powders", "Natural colour & exfoliation", "Saponin-based cleansers"],
    herbs: ["Neem Powder", "Reetha Powder", "Shikakai Powder", "Indigo Powder"],
  },
  {
    slug: "ayurvedic",
    title: "Ayurvedic & herbal brands",
    short: "Raw herbs and powders for Ayurvedic and traditional formulations.",
    text: "Manufacturers of Ayurvedic and herbal products buy single-herb powders as raw material for their own formulations and blends, made to an agreed specification.",
    uses: ["Single-herb powders", "Raw material for blends", "Private label herbal powders", "Capsule & tablet makers"],
    herbs: ["Amla Powder", "Ashwagandha Powder", "Brahmi Powder", "Moringa Powder"],
  },
  {
    slug: "natural-dyes",
    title: "Natural dyes & crafts",
    short: "Plant-based colour for mehndi, textiles and craft use.",
    text: "Henna is the traditional base for mehndi body art, and indigo is one of the oldest plant dyes for textiles. Both are supplied to artists, craft suppliers and natural-dye users.",
    uses: ["Mehndi / body-art henna", "Textile & yarn dyeing", "Craft & art supplies"],
    herbs: ["Henna Powder", "Indigo Powder"],
  },
  {
    slug: "wholesale",
    title: "Wholesalers & distributors",
    short: "Regular bulk supply for importers, distributors and retailers.",
    text: "Importers and distributors buy in bulk to repack for their markets, either under our product description or their own brand, with pack sizes planned around their sales channel.",
    uses: ["Bulk supply for repacking", "Retail-ready packs", "Mixed-product shipments"],
    herbs: [],
  },
];

// Sourcing / processing steps (Quality page)
export const PROCESS = [
  { title: "Sourcing", text: "Herbs are procured from growing regions in season, from suppliers we work with regularly." },
  { title: "Cleaning & sorting", text: "Raw material is cleaned and sorted to remove stones, stems and other foreign matter." },
  { title: "Drying", text: "Material is dried to bring moisture down, which protects colour and shelf life." },
  { title: "Milling & sieving", text: "Dried herbs are ground and sieved to the particle size agreed for your use." },
  { title: "Checking", text: "Each lot is checked against the agreed specification before packing." },
  { title: "Packing & dispatch", text: "Packed in lined, sealed packaging, labelled, and dispatched with export documents." },
];

// Kya-kya check / share kar sakte hain (Quality page)
export const QUALITY_PARAMETERS = [
  { name: "Appearance & colour", text: "Matched to the agreed description and, if you like, to your approved sample." },
  { name: "Odour", text: "Characteristic of the herb, free from musty or foreign smells." },
  { name: "Particle size (mesh)", text: "Fine, extra-fine or coarse — milled and sieved to the mesh you need." },
  { name: "Moisture", text: "Kept low for stability in storage and transit." },
  { name: "Foreign matter", text: "Cleaned to remove stones, stems, sand and other foreign material." },
  { name: "Purity", text: "Single herb, no added fillers, colours or chemicals unless you ask for a blend." },
];

export const PACKAGING = [
  { title: "Bulk packing", text: "Lined bags or cartons for wholesale and manufacturing buyers. Common bulk sizes such as 25 kg are available — tell us your preferred size." },
  { title: "Retail-ready packs", text: "Smaller pouches and jars for shelves and e-commerce, plain or printed." },
  { title: "Private label", text: "Your brand name, design and label text on the pack, in the language your market needs." },
  { title: "Custom requirement", text: "Special inner liners, carton marks, pallet loads or mixed-product shipments on request." },
];

// FAQs — `group` ke hisaab se FAQ page par sections bante hain
export const FAQS = [
  { group: "Ordering", q: "How do I get a price quote?", a: "Send us the product name, quantity, packaging preference and destination country through the contact form, email or WhatsApp. We reply with availability, specification and a quotation." },
  { group: "Ordering", q: "Is there a minimum order quantity?", a: "It depends on the product and packaging. We are happy to discuss trial quantities for new buyers — tell us the quantity you have in mind and we will confirm what is possible." },
  { group: "Ordering", q: "Can I get a sample before ordering?", a: "Ask us about samples for the product you are interested in. Sample availability and any courier cost are confirmed together with your enquiry." },
  { group: "Ordering", q: "How long does it take to prepare an order?", a: "Preparation time depends on the product, quantity and packaging. We confirm the expected dispatch time with your quotation." },
  { group: "Products & quality", q: "Do your powders contain additives?", a: "Single-herb powders are supplied as the pure herb, without added fillers, colours or chemicals. Blends are made only to the formula you ask for." },
  { group: "Products & quality", q: "Can you supply a specific mesh size or colour?", a: "Yes. Particle size, colour range and other parameters are agreed with you before production, and each lot is checked against that specification." },
  { group: "Products & quality", q: "Can you share test reports or documents?", a: "Tell us which documents your market or customer requires. We will confirm what can be provided for the product before you place the order." },
  { group: "Products & quality", q: "How should herbal powders be stored?", a: "Keep them in a cool, dry place away from direct sunlight, heat and moisture, with the packaging sealed when not in use." },
  { group: "Shipping & payment", q: "Which countries do you ship to?", a: "We ship to buyers worldwide. Share your destination country and we will advise on the best shipping option and the documents needed." },
  { group: "Shipping & payment", q: "Do you ship by sea or by air?", a: "Smaller quantities usually go by air or courier, larger quantities by sea. We suggest the option that suits your quantity, timeline and budget." },
  { group: "Shipping & payment", q: "What are the payment terms?", a: "Payment terms are agreed per order and are stated clearly in the quotation before you confirm." },
  { group: "OEM & private label", q: "Can you pack products under my brand?", a: "Yes. We offer private label and OEM supply — share your brand name, label artwork and pack size, and we will work out the details with you." },
  { group: "OEM & private label", q: "Can you make a custom herbal blend?", a: "Send us your blend formula or requirement. We will check the ingredients and confirm whether we can produce it to your specification." },
  { group: "OEM & private label", q: "Do you help with label text?", a: "We can share product information such as botanical name and ingredients for your label. Final label claims and compliance for your market remain your responsibility." },
];

// Herb guide — website par "Herb Guide" page. Sirf jaankari; medical advice nahi.
export const HERBS = [
  { name: "Henna", product: "Henna Powder", botanical: "Lawsonia inermis", part: "Leaves", color: "Green to khaki green", uses: ["Natural hair colour (red–orange tones)", "Mehndi / body art", "Base for herbal hair-colour blends", "Hair conditioning packs"], about: "Henna leaves contain lawsone, a natural pigment that binds to keratin. Dried, finely sifted henna powder has been used across India, the Middle East and North Africa for centuries for hair colour and body art." },
  { name: "Indigo", product: "Indigo Powder", botanical: "Indigofera tinctoria", part: "Leaves", color: "Blue-green to dark green", uses: ["Brown to black hair colour with henna", "Natural textile and yarn dye", "Natural colourant in soaps"], about: "Indigo leaf powder gives blue tones. Used after or mixed with henna, it produces brown to black hair shades without synthetic dyes. It is also one of the world's oldest textile dyes." },
  { name: "Amla", product: "Amla Powder", botanical: "Phyllanthus emblica", part: "Fruit", color: "Light brown to brownish green", uses: ["Hair packs and hair oils", "Mixed with henna to adjust tone", "Ayurvedic formulations", "Herbal cosmetic blends"], about: "Amla, or Indian gooseberry, is one of the best-known fruits in Ayurveda and one of the three fruits in Triphala. The dried fruit powder is widely used in hair care and herbal formulations." },
  { name: "Reetha", product: "Reetha Powder", botanical: "Sapindus mukorossi", part: "Fruit shell (soapnut)", color: "Light brown", uses: ["Herbal hair wash powders", "Natural shampoos and cleansers", "Natural laundry and jewellery cleaning"], about: "Reetha (soapnut) shells are rich in natural saponins that foam in water, which is why they have long been used as a gentle, plant-based cleanser for hair, fabric and household use." },
  { name: "Shikakai", product: "Shikakai Powder", botanical: "Acacia concinna", part: "Pods", color: "Brown", uses: ["Traditional hair cleanser", "Herbal shampoo blends with reetha and amla", "Scalp care products"], about: "Shikakai, meaning 'fruit for hair', is a traditional Indian hair-wash ingredient. Its pods contain mild natural saponins and are commonly blended with reetha and amla." },
  { name: "Neem", product: "Neem Powder", botanical: "Azadirachta indica", part: "Leaves", color: "Green to olive green", uses: ["Face packs and skincare", "Herbal soaps", "Hair and scalp care", "Botanical ingredient in cosmetics"], about: "Neem is one of the most widely used trees in Indian tradition. Neem leaf powder is popular in face packs, soaps and scalp-care products." },
  { name: "Bhringraj", product: "Bhringraj Powder", botanical: "Eclipta prostrata (syn. Eclipta alba)", part: "Leaves / aerial parts", color: "Dark green", uses: ["Hair oils", "Hair packs", "Ayurvedic hair-care formulations"], about: "Known in Ayurveda as 'king of hair', bhringraj is a classic ingredient in traditional hair oils and hair packs." },
  { name: "Brahmi", product: "Brahmi Powder", botanical: "Bacopa monnieri", part: "Aerial parts", color: "Green to greenish brown", uses: ["Herbal hair oils", "Ayurvedic formulations", "Herbal blends"], about: "Brahmi is a small creeping herb that grows in wet areas and is a well-known ingredient in traditional Ayurvedic preparations and hair oils." },
  { name: "Moringa", product: "Moringa Powder", botanical: "Moringa oleifera", part: "Leaves", color: "Bright green", uses: ["Food and nutrition products", "Cosmetic face packs", "Herbal blends"], about: "Moringa leaves are dried and milled into a bright green powder used in food products, nutrition blends and cosmetics." },
  { name: "Tulsi", product: "Tulsi Powder", botanical: "Ocimum tenuiflorum (Holy basil)", part: "Leaves", color: "Green to brownish green", uses: ["Herbal tea blends", "Face packs", "Ayurvedic formulations"], about: "Tulsi, or holy basil, is a sacred plant in Indian homes and a common ingredient in herbal teas, face packs and traditional preparations." },
  { name: "Ashwagandha", product: "Ashwagandha Powder", botanical: "Withania somnifera", part: "Root", color: "Light brown to cream", uses: ["Ayurvedic formulations", "Raw material for supplements", "Herbal blends"], about: "Ashwagandha root is one of the most widely traded Ayurvedic herbs, supplied as powder to manufacturers of herbal products and supplements." },
  { name: "Hibiscus", product: "Hibiscus Powder", botanical: "Hibiscus rosa-sinensis", part: "Flowers / leaves", color: "Reddish pink to maroon", uses: ["Hair packs and conditioners", "Natural colour in cosmetics", "Herbal hair oils"], about: "Hibiscus flowers and leaves are a traditional hair-care ingredient in India, used in hair packs and oils, and add a natural reddish colour to cosmetics." },
];

export const ABOUT_STORY = [
  "RS Vediq International was started with a simple idea: buyers around the world want natural, plant-based ingredients, and India grows some of the finest herbs used in hair care, skin care and Ayurveda.",
  "We focus on a practical range of herbal powders, extracts and botanicals, and on doing the basics well — agreeing a clear specification, preparing each order carefully, packing it to survive the journey, and keeping our buyers informed until delivery.",
  "Our customers include wholesalers, distributors, cosmetic and hair-care brands, soap makers and manufacturers of herbal products. Some buy in bulk to repack, others buy under their own label. We work with each of them on quantity, packaging and documents to suit their market.",
];

export const WHAT_WE_DO = [
  { title: "Herbal powders", text: "Single-herb powders such as henna, indigo, amla, reetha, shikakai and neem, milled to your required fineness." },
  { title: "Extracts & botanicals", text: "Herbal extracts and dried botanicals for cosmetic, personal-care and herbal manufacturers." },
  { title: "Natural oils", text: "Plant oils for hair care, skin care and cosmetic formulation." },
  { title: "OEM & private label", text: "Products packed and labelled under your brand, in the pack sizes your market needs." },
];

export const OEM_SERVICES = [
  { title: "Private label packing", text: "Our product in your packaging, with your brand name and label." },
  { title: "Custom blends", text: "Herbal mixes made to your formula — for example henna–indigo or amla–reetha–shikakai hair-wash blends." },
  { title: "Pack sizes & formats", text: "Bulk, retail pouches, jars or sachets, sized for your channel." },
  { title: "Label information", text: "Botanical names, ingredient lists and product details for your label artwork." },
];

export const OEM_STEPS = [
  { title: "Share your idea", text: "Product, quantity, target market, pack size and any reference sample." },
  { title: "Specification & quote", text: "We confirm ingredients, specification, packaging and a quotation." },
  { title: "Artwork & approval", text: "You share label artwork; we confirm the packing details with you." },
  { title: "Production & packing", text: "Your order is prepared, packed under your label and checked." },
  { title: "Dispatch", text: "Shipped with the export documents for your destination." },
];

export const OEM_NEEDS = [
  "Product name(s) and specification, or a reference sample",
  "Quantity per order and expected repeat orders",
  "Pack size and packaging type",
  "Label artwork (or brand name and text)",
  "Destination country and any document requirements",
];
