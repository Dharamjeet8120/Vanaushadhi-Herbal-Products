
import { Link } from "react-router-dom";
import "../assets/css/company-overview.css";

const productGroups = [
  {
    number: "01",
    icon: "🌿",
    title: "Ayurvedic & Herbal Powders",
    description:
      "Botanical powders for businesses working across traditional wellness, personal care, food, and herbal formulation categories.",
    tags: ["Botanical ingredients", "Herbal formulations", "Wellness"],
  },
  {
    number: "02",
    icon: "💧",
    title: "Herbal Extracts",
    description:
      "Plant-derived extracts for ingredient-focused applications in wellness, cosmetics, personal care, and nutraceutical product development.",
    tags: ["Plant extracts", "Cosmetics", "Nutraceuticals"],
  },
  {
    number: "03",
    icon: "🌸",
    title: "Natural & Essential Oils",
    description:
      "Natural oils and aromatic ingredients for suitable personal care, wellness, and other ingredient-based applications.",
    tags: ["Natural oils", "Aromatic ingredients", "Personal care"],
  },
  {
    number: "04",
    icon: "✨",
    title: "Lifestyle & Wellness Products",
    description:
      "A broader product offering inspired by natural ingredients and the evolving needs of wellness-focused businesses and consumers.",
    tags: ["Lifestyle", "Natural living", "Wellness"],
  },
];

const industries = [
  {
    icon: "🍃",
    title: "Ayurveda & Traditional Wellness",
    description:
      "Herbal ingredients and botanical materials for businesses developing products inspired by traditional Indian wellness practices.",
  },
  {
    icon: "🧴",
    title: "Cosmetics & Personal Care",
    description:
      "Natural oils, herbal powders, and extracts that can serve as ingredients in suitable skincare, haircare, and personal care formulations.",
  },
  {
    icon: "🥗",
    title: "Food & Culinary Applications",
    description:
      "Selected botanical ingredients and spices for appropriate culinary, flavour, and food-related applications, subject to product specifications and applicable regulations.",
  },
  {
    icon: "⚗️",
    title: "Nutraceuticals & Wellness",
    description:
      "Ingredient categories relevant to businesses developing powders, capsules, extracts, and other wellness-oriented products, subject to regulatory requirements.",
  },
];

const markets = [
  {
    code: "JP",
    name: "Japan",
    description:
      "A target market where product specifications, documentation, and applicable import requirements are important.",
  },
  {
    code: "TW",
    name: "Taiwan",
    description:
      "A market of interest for herbal ingredients and suitable wellness and personal care applications.",
  },
  {
    code: "KR",
    name: "South Korea",
    description:
      "A target market for exploring opportunities in natural ingredients, cosmetics, and wellness-related categories.",
  },
  {
    code: "US",
    name: "United States",
    description:
      "A potential market across natural health products, Ayurvedic wellness, and nutraceutical-related businesses.",
  },
  {
    code: "VN",
    name: "Vietnam",
    description:
      "A target market for suitable herbal ingredients serving health, wellness, and food-related industries.",
  },
];

const values = [
  {
    icon: "✓",
    title: "Quality Consciousness",
    description:
      "Emphasising suitable sourcing, clear product specifications, careful handling, and appropriate quality checks.",
  },
  {
    icon: "◇",
    title: "Customer Focus",
    description:
      "Understanding buyer requirements and communicating product information, documentation, and commercial details clearly.",
  },
  {
    icon: "↗",
    title: "Global Outlook",
    description:
      "Building an export-oriented approach that considers destination-market requirements and dependable logistics.",
  },
  {
    icon: "♻",
    title: "Responsible Practices",
    description:
      "Keeping responsible sourcing, thoughtful packaging, and sustainability considerations in view as the business develops.",
  },
];

export default function CompanyOverview() {
  return (
    <main className="company-overview-page">
      {/* HERO */}
      <section className="co-hero">
        <div className="co-hero-orb co-orb-one" />
        <div className="co-hero-orb co-orb-two" />

        <div className="co-container co-hero-grid">
          <div className="co-hero-copy">
            <div className="co-eyebrow">
              <span className="co-eyebrow-line" />
              R.S. VEDIQ INTERNATIONAL
            </div>

            <h1>
              Nature's Goodness.
              <br />
              <span>Global Possibilities.</span>
            </h1>

            <p className="co-hero-description">
              Exploring the potential of Ayurvedic powders, herbal extracts,
              natural oils, and wellness-oriented products through a
              nature-inspired, quality-conscious, and export-focused approach.
            </p>

            <div className="co-hero-actions">
              <a href="#co-about" className="co-primary-button">
                Explore Our Company <span>↓</span>
              </a>

              <Link to="/about-us" className="co-outline-button">
                Back to About Us <span>↗</span>
              </Link>
            </div>

            <div className="co-hero-note">
              <span className="co-note-dot" />
              Rooted in natural ingredients. Oriented towards global markets.
            </div>
          </div>

          <div className="co-hero-art" aria-label="Botanical illustration">
            <div className="co-art-circle co-art-circle-outer" />
            <div className="co-art-circle co-art-circle-inner" />

            <div className="co-art-center">
              <span className="co-art-leaf">❧</span>
              <span className="co-art-center-label">NATURE</span>
              <span className="co-art-center-small">MEETS WELLNESS</span>
            </div>

            <span className="co-art-particle particle-one">✦</span>
            <span className="co-art-particle particle-two">✧</span>
            <span className="co-art-particle particle-three">✦</span>

            <div className="co-art-caption">
              <span>BOTANICAL INGREDIENTS</span>
              <span>QUALITY · CARE · CONNECTION</span>
            </div>
          </div>
        </div>

        <a href="#co-about" className="co-scroll-indicator">
          <span /> SCROLL TO DISCOVER
        </a>
      </section>

      {/* INTRODUCTION */}
      <section className="co-section co-intro" id="co-about">
        <div className="co-container co-intro-grid">
          <div className="co-section-label">
            <span>01 / WHO WE ARE</span>
            <div className="co-label-line" />
            <p>Our Company</p>
          </div>

          <div className="co-intro-content">
            <h2 className="co-heading">
              Connecting the world with the
              <span> potential of nature.</span>
            </h2>

            <p className="co-lead">
              R.S. Vediq International focuses on Ayurvedic powders, herbal
              extracts, natural oils, and lifestyle wellness products for
              relevant business and consumer applications.
            </p>

            <p>
              Inspired by India's long-standing relationship with botanical
              ingredients and traditional wellness practices, our business
              profile brings together product categories that serve a variety
              of industries. These include traditional wellness, cosmetics and
              personal care, food-related applications, and nutraceuticals,
              depending on the suitability and specifications of each product.
            </p>

            <p>
              Our company approach is centred on understanding product
              requirements, coordinating with suppliers, maintaining clear
              communication, and considering the documentation and logistics
              involved in serving domestic and international buyers.
            </p>

            <p>
              We recognise that every market and every application has its own
              expectations. Product information, quality requirements, handling
              needs, packaging, and applicable regulations all form important
              considerations in building dependable business relationships.
            </p>

            <div className="co-inline-highlight">
              <span className="co-highlight-mark">“</span>
              <p>
                Our direction is guided by the value of natural ingredients,
                responsible business practices, and long-term partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS APPROACH */}
      <section className="co-approach">
        <div className="co-container">
          <div className="co-centered-heading">
            <span className="co-kicker">OUR APPROACH</span>
            <h2>
              From product understanding
              <br />
              to <em>business connection.</em>
            </h2>
            <p>
              We consider the complete buyer journey, from understanding
              requirements to coordinating product details and export-related
              processes.
            </p>
          </div>

          <div className="co-process-grid">
            <article className="co-process-card">
              <span className="co-process-number">01</span>
              <div className="co-process-icon">⌕</div>
              <h3>Understand</h3>
              <p>
                Identify buyer needs, intended applications, specifications,
                quantities, and destination-market requirements.
              </p>
            </article>

            <article className="co-process-card">
              <span className="co-process-number">02</span>
              <div className="co-process-icon">◈</div>
              <h3>Coordinate</h3>
              <p>
                Coordinate with relevant suppliers on product availability,
                specifications, packaging, and order requirements.
              </p>
            </article>

            <article className="co-process-card">
              <span className="co-process-number">03</span>
              <div className="co-process-icon">✓</div>
              <h3>Review</h3>
              <p>
                Consider applicable quality checks, product documents, and
                regulatory requirements for the intended market.
              </p>
            </article>

            <article className="co-process-card">
              <span className="co-process-number">04</span>
              <div className="co-process-icon">↗</div>
              <h3>Connect</h3>
              <p>
                Work towards clear communication, organised order coordination,
                and suitable shipping arrangements.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="co-section co-products" id="co-products">
        <div className="co-container">
          <div className="co-products-heading">
            <div>
              <span className="co-kicker">02 / WHAT WE OFFER</span>
              <h2 className="co-heading">
                A world of <span>natural ingredients.</span>
              </h2>
            </div>

            <p>
              Our product portfolio is centred on botanical ingredients and
              wellness-oriented categories, with suitability depending on
              individual product specifications and buyer requirements.
            </p>
          </div>

          <div className="co-product-grid">
            {productGroups.map((product) => (
              <article className="co-product-card" key={product.number}>
                <div className="co-product-card-top">
                  <span className="co-product-number">{product.number}</span>
                  <span className="co-product-icon">{product.icon}</span>
                </div>

                <h3>{product.title}</h3>
                <p>{product.description}</p>

                <div className="co-product-tags">
                  {product.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <a href="#co-contact" className="co-product-link">
                  Discuss Requirements <span>↗</span>
                </a>
              </article>
            ))}
          </div>

          <p className="co-disclaimer">
            Product availability, specifications, intended uses, and
            documentation should be confirmed for each individual enquiry.
          </p>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="co-industries">
        <div className="co-container">
          <div className="co-centered-heading">
            <span className="co-kicker">03 / APPLICATION AREAS</span>
            <h2>
              Natural ingredients.
              <br />
              <em>Multiple possibilities.</em>
            </h2>
            <p>
              Different ingredient categories can support different
              formulations and industries when the relevant product and
              regulatory requirements are met.
            </p>
          </div>

          <div className="co-industry-grid">
            {industries.map((industry, index) => (
              <article className="co-industry-card" key={industry.title}>
                <div className="co-industry-top">
                  <span>{industry.icon}</span>
                  <small>0{index + 1}</small>
                </div>

                <h3>{industry.title}</h3>
                <p>{industry.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* QUALITY */}
      <section className="co-section co-quality">
        <div className="co-container co-quality-grid">
          <div className="co-quality-visual">
            <div className="co-quality-frame">
              <span className="co-quality-leaf">❧</span>
              <div className="co-quality-circle">
                <span>QUALITY</span>
                <strong>MATTERS</strong>
              </div>
              <span className="co-quality-side-note">
                CARE IN EVERY STEP
              </span>
            </div>
          </div>

          <div className="co-quality-content">
            <span className="co-kicker">04 / OUR QUALITY APPROACH</span>
            <h2 className="co-heading">
              Confidence begins with
              <span> clarity and care.</span>
            </h2>

            <p>
              For botanical and wellness-related products, understanding the
              source, specification, handling, packaging, and intended use is
              an important part of responsible business coordination.
            </p>

            <div className="co-quality-point">
              <span>01</span>
              <div>
                <h3>Supplier Coordination</h3>
                <p>
                  Communicating product requirements and coordinating with
                  suppliers on availability, specifications, and preparation.
                </p>
              </div>
            </div>

            <div className="co-quality-point">
              <span>02</span>
              <div>
                <h3>Product & Document Review</h3>
                <p>
                  Reviewing the relevant product information and documents
                  needed for buyer evaluation and applicable compliance checks.
                </p>
              </div>
            </div>

            <div className="co-quality-point">
              <span>03</span>
              <div>
                <h3>Packaging & Handling</h3>
                <p>
                  Considering suitable packaging, product protection, and
                  handling needs throughout order preparation and shipping.
                </p>
              </div>
            </div>

            <div className="co-quality-point">
              <span>04</span>
              <div>
                <h3>Market-Specific Requirements</h3>
                <p>
                  Recognising that documentation, testing, labelling, and
                  certifications depend on the product and destination market.
                </p>
              </div>
            </div>

            <p className="co-quality-note">
              Specific tests, certifications, and compliance status must be
              verified for the individual product and shipment.
            </p>
          </div>
        </div>
      </section>

      {/* GLOBAL MARKETS */}
      <section className="co-global">
        <div className="co-container">
          <div className="co-global-heading">
            <div>
              <span className="co-kicker">05 / GLOBAL OUTLOOK</span>
              <h2>
                Building connections
                <br />
                <em>across borders.</em>
              </h2>
            </div>

            <p>
              The company profile identifies the following international
              markets as areas of export interest. Actual availability and
              market access depend on the product, buyer requirements, and
              applicable import regulations.
            </p>
          </div>

          <div className="co-market-grid">
            {markets.map((market, index) => (
              <article className="co-market-card" key={market.code}>
                <span className="co-market-code">{market.code}</span>
                <span className="co-market-index">
                  MARKET 0{index + 1}
                </span>
                <h3>{market.name}</h3>
                <p>{market.description}</p>
                <span className="co-market-arrow">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXPORT JOURNEY */}
      <section className="co-section co-export">
        <div className="co-container">
          <div className="co-centered-heading">
            <span className="co-kicker">06 / EXPORT COORDINATION</span>
            <h2>
              A considered approach
              <br />
              to <em>international business.</em>
            </h2>
            <p>
              Export transactions involve coordination between buyers,
              suppliers, documentation, finance, and logistics.
            </p>
          </div>

          <div className="co-export-timeline">
            <article className="co-timeline-item">
              <span className="co-timeline-number">01</span>
              <div>
                <h3>Buyer Enquiry</h3>
                <p>
                  Understand the required product, quantity, destination,
                  specifications, and intended application.
                </p>
              </div>
            </article>

            <article className="co-timeline-item">
              <span className="co-timeline-number">02</span>
              <div>
                <h3>Product Information & Samples</h3>
                <p>
                  Where appropriate and available, coordinate product
                  information and sample evaluation with the buyer.
                </p>
              </div>
            </article>

            <article className="co-timeline-item">
              <span className="co-timeline-number">03</span>
              <div>
                <h3>Quotation & Order Confirmation</h3>
                <p>
                  Clarify pricing, quantity, packaging, payment terms,
                  shipping arrangements, and the documents required.
                </p>
              </div>
            </article>

            <article className="co-timeline-item">
              <span className="co-timeline-number">04</span>
              <div>
                <h3>Preparation & Documentation</h3>
                <p>
                  Coordinate product preparation, relevant checks, packaging,
                  and applicable export documentation.
                </p>
              </div>
            </article>

            <article className="co-timeline-item">
              <span className="co-timeline-number">05</span>
              <div>
                <h3>Shipment & Communication</h3>
                <p>
                  Coordinate shipping arrangements and maintain clear
                  communication with the buyer through the order process.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="co-values">
        <div className="co-container">
          <div className="co-values-heading">
            <span className="co-kicker">07 / WHAT GUIDES US</span>
            <h2>
              Principles behind
              <br />
              <em>our direction.</em>
            </h2>
          </div>

          <div className="co-values-grid">
            {values.map((value) => (
              <article className="co-value-card" key={value.title}>
                <span className="co-value-icon">{value.icon}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="co-section co-purpose">
        <div className="co-container co-purpose-grid">
          <article className="co-purpose-card co-purpose-vision">
            <span className="co-kicker">OUR VISION</span>
            <span className="co-purpose-symbol">◎</span>
            <h2>A healthier future, inspired by nature.</h2>
            <p>
              To develop a business that connects the value of natural
              ingredients with evolving needs across wellness, personal care,
              and other suitable industries, while building responsible,
              long-term business relationships.
            </p>
            <Link to="/our-vision" className="co-purpose-link">
              Explore Our Vision <span>↗</span>
            </Link>
          </article>

          <article className="co-purpose-card co-purpose-mission">
            <span className="co-kicker">OUR MISSION</span>
            <span className="co-purpose-symbol">↗</span>
            <h2>Make every business connection meaningful.</h2>
            <p>
              To coordinate suitable natural ingredient products with
              customer requirements through clear communication, thoughtful
              sourcing, attention to product information, and organised
              order and export processes.
            </p>
            <Link to="/about-us" className="co-purpose-link">
              Learn About Us <span>↗</span>
            </Link>
          </article>
        </div>
      </section>

      {/* SUSTAINABILITY */}
      <section className="co-sustainability">
        <div className="co-container co-sustainability-inner">
          <div className="co-sustainability-icon">♻</div>

          <div>
            <span className="co-kicker">08 / LOOKING AHEAD</span>
            <h2>Growth with responsibility in mind.</h2>
            <p>
              Responsible sourcing, appropriate packaging, careful use of
              resources, and transparent communication are important
              considerations for a business working with natural ingredients.
              We see these principles as relevant to long-term relationships
              and sustainable business development.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="co-contact" id="co-contact">
        <div className="co-contact-orbit" />

        <div className="co-contact-content">
          <span className="co-kicker">LET'S CONNECT</span>
          <h2>
            Looking for natural
            <br />
            ingredient solutions?
          </h2>
          <p>
            Share your product requirements, intended application, quantity,
            and destination market so the enquiry can be reviewed accordingly.
          </p>

          <Link to="/about-us" className="co-contact-button">
            Return to Our Website <span>↗</span>
          </Link>
        </div>
      </section>

     
    </main>
  );
}
