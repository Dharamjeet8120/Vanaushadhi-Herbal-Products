
import { Link } from "react-router-dom";
import "../assets/css/our-rd.css";

const researchAreas = [
  {
    number: "01",
    icon: "✿",
    title: "Herbal Ingredient Research",
    description:
      "Explore herbal ingredients, their characteristics, sourcing information and potential applications across wellness, personal care and food industries.",
    tags: ["Herbal Ingredients", "Product Knowledge"],
  },
  {
    number: "02",
    icon: "◈",
    title: "Quality & Sourcing",
    description:
      "Focus on responsible supplier selection, raw material evaluation, product specifications and quality checks throughout the sourcing process.",
    tags: ["Supplier Evaluation", "Quality Checks"],
  },
  {
    number: "03",
    icon: "⌘",
    title: "Product Applications",
    description:
      "Understand how herbal powders, natural oils and extracts can serve different requirements in Ayurveda, cosmetics, food and nutraceutical applications.",
    tags: ["Application Research", "Market Needs"],
  },
  {
    number: "04",
    icon: "◎",
    title: "Standards & Compliance",
    description:
      "Consider applicable product requirements, documentation, packaging standards and destination-market regulations when evaluating product suitability.",
    tags: ["Documentation", "Export Readiness"],
  },
];

const process = [
  {
    number: "01",
    title: "Understand",
    text: "Identify product requirements, intended applications and buyer expectations.",
  },
  {
    number: "02",
    title: "Evaluate",
    text: "Review ingredient information, supplier details, specifications and quality requirements.",
  },
  {
    number: "03",
    title: "Verify",
    text: "Coordinate applicable quality checks and review available product documentation.",
  },
  {
    number: "04",
    title: "Deliver",
    text: "Align product selection, packaging and documentation with the agreed requirements.",
  },
];

export default function OurRD() {
  return (
    <main className="our-rd-page">
      {/* HERO */}
      <section className="rd-hero">
        <div className="rd-hero-pattern" aria-hidden="true" />

        <div className="rd-container rd-hero-layout">
          <div className="rd-hero-content">
            <span className="rd-eyebrow">
              <span className="rd-eyebrow-line" />
              RESEARCH & DEVELOPMENT
            </span>

            <h1>
              Researching Nature.
              <br />
              <span>Refining Possibilities.</span>
            </h1>

            <p className="rd-hero-description">
              Exploring herbal ingredients, understanding product
              applications and prioritising quality-focused sourcing
              for evolving global market requirements.
            </p>

            <div className="rd-hero-actions">
              <Link to="/contact-us" className="rd-btn rd-btn-primary">
                Discuss Your Requirements
                <span aria-hidden="true">↗</span>
              </Link>

              <a href="#rd-approach" className="rd-text-link">
                Explore Our Approach <span aria-hidden="true">↓</span>
              </a>
            </div>

            <div className="rd-hero-note">
              <span className="rd-note-dot" />
              Nature-inspired. Quality-focused. Market-aware.
            </div>
          </div>

          <div className="rd-hero-visual">
            <div className="rd-visual-glow" />

            <div className="rd-visual-card">
              <div className="rd-visual-top">
                <span>BOTANICAL INSIGHTS</span>
                <span className="rd-live-dot" />
              </div>

              <div className="rd-botanical-art" aria-hidden="true">
                <svg
                  viewBox="0 0 420 430"
                  role="img"
                  aria-label="Decorative botanical illustration"
                >
                  <defs>
                    <linearGradient
                      id="rd-leaf-gradient"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#b7d7a2" />
                      <stop offset="100%" stopColor="#44794c" />
                    </linearGradient>
                    <linearGradient
                      id="rd-leaf-dark"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#769c68" />
                      <stop offset="100%" stopColor="#254b37" />
                    </linearGradient>
                  </defs>

                  <circle
                    cx="210"
                    cy="208"
                    r="157"
                    fill="none"
                    stroke="#8fb58a"
                    strokeOpacity=".22"
                    strokeWidth="1"
                  />
                  <circle
                    cx="210"
                    cy="208"
                    r="124"
                    fill="none"
                    stroke="#8fb58a"
                    strokeOpacity=".2"
                    strokeDasharray="4 9"
                  />

                  <g
                    fill="none"
                    stroke="#c2d7b0"
                    strokeWidth="3"
                    strokeLinecap="round"
                  >
                    <path d="M209 365 C210 290 196 208 140 104" />
                    <path d="M210 316 C252 255 279 194 278 112" />
                    <path d="M207 276 C163 240 121 217 78 211" />
                    <path d="M218 336 C265 302 309 286 351 287" />
                    <path d="M204 226 C239 198 261 166 274 140" />
                  </g>

                  <g
                    fill="url(#rd-leaf-gradient)"
                    stroke="#d4e6c8"
                    strokeOpacity=".4"
                    strokeWidth="1"
                  >
                    <path d="M171 174 C106 175 73 127 81 77 C131 83 177 120 171 174Z" />
                    <path d="M177 202 C113 217 65 184 48 143 C101 132 157 158 177 202Z" />
                    <path d="M225 250 C230 184 279 147 326 157 C315 210 273 249 225 250Z" />
                    <path d="M216 294 C266 244 322 247 354 276 C314 314 259 320 216 294Z" />
                    <path d="M196 144 C167 88 187 43 225 24 C250 70 237 117 196 144Z" />
                  </g>

                  <g fill="url(#rd-leaf-dark)">
                    <path d="M190 270 C137 270 103 307 111 350 C156 341 187 313 190 270Z" />
                    <path d="M231 190 C248 135 291 116 324 135 C306 176 270 198 231 190Z" />
                    <path d="M204 342 C166 318 130 332 116 365 C151 384 187 371 204 342Z" />
                  </g>

                  <g
                    fill="none"
                    stroke="#e0ebd7"
                    strokeOpacity=".6"
                    strokeWidth="1.3"
                  >
                    <path d="M91 88 L165 164" />
                    <path d="M59 151 L166 197" />
                    <path d="M315 168 L231 242" />
                    <path d="M343 280 L221 291" />
                    <path d="M222 39 L198 138" />
                  </g>

                  <circle cx="210" cy="208" r="5" fill="#d5e8bf" />
                </svg>
              </div>

              <div className="rd-visual-bottom">
                <div>
                  <span className="rd-visual-label">OUR FOCUS</span>
                  <strong>Botanical Intelligence</strong>
                </div>
                <span className="rd-visual-symbol">✳</span>
              </div>
            </div>

            <div className="rd-floating-badge">
              <span className="rd-badge-icon">✦</span>
              <div>
                <strong>Quality First</strong>
                <span>At every stage</span>
              </div>
            </div>

            <span className="rd-visual-caption">
              NATURE · KNOWLEDGE · QUALITY
            </span>
          </div>
        </div>

        <div className="rd-hero-bottom-line" />
      </section>

      {/* INTRODUCTION */}
      <section className="rd-intro" id="rd-approach">
        <div className="rd-container rd-intro-grid">
          <div>
            <span className="rd-section-label">OUR APPROACH</span>
            <h2>
              Turning product knowledge
              <br />
              into <span>informed decisions.</span>
            </h2>
          </div>

          <div className="rd-intro-copy">
            <p>
              At R.S. Vediq International, our approach to research and
              development is centred on understanding herbal ingredients,
              evaluating sourcing information and aligning product
              requirements with relevant applications and quality
              expectations.
            </p>
            <p>
              By connecting product knowledge with responsible sourcing
              and market awareness, we aim to support informed product
              selection for customers across diverse industries.
            </p>
          </div>
        </div>
      </section>

      {/* RESEARCH AREAS */}
      <section className="rd-areas">
        <div className="rd-container">
          <div className="rd-section-heading">
            <div>
              <span className="rd-section-label">AREAS OF FOCUS</span>
              <h2>
                A thoughtful approach
                <br />
                to <span>product excellence.</span>
              </h2>
            </div>

            <p>
              Every product deserves a considered approach—from
              understanding its origin to evaluating its intended use.
            </p>
          </div>

          <div className="rd-cards-grid">
            {researchAreas.map((area) => (
              <article className="rd-area-card" key={area.number}>
                <div className="rd-card-top">
                  <span className="rd-card-icon" aria-hidden="true">
                    {area.icon}
                  </span>
                  <span className="rd-card-number">{area.number}</span>
                </div>

                <h3>{area.title}</h3>
                <p>{area.description}</p>

                <div className="rd-tags">
                  {area.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="rd-card-bottom-line" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="rd-workflow">
        <div className="rd-container">
          <div className="rd-workflow-heading">
            <span className="rd-section-label">OUR WORKFLOW</span>
            <h2>
              From understanding
              <br />
              to <span>delivery.</span>
            </h2>
            <p>
              A structured approach helps keep product requirements,
              quality considerations and documentation aligned.
            </p>
          </div>

          <div className="rd-process-grid">
            {process.map((step, index) => (
              <article className="rd-process-step" key={step.number}>
                <div className="rd-process-number">
                  <span>{step.number}</span>
                  {index !== process.length - 1 && (
                    <span className="rd-process-line" />
                  )}
                </div>

                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="rd-industries">
        <div className="rd-container rd-industries-layout">
          <div className="rd-industries-heading">
            <span className="rd-section-label">APPLICATION LANDSCAPE</span>
            <h2>
              Knowledge that connects
              <br />
              across <span>industries.</span>
            </h2>
            <p>
              Understanding ingredient requirements and intended
              applications is an important part of selecting suitable
              products for different business needs.
            </p>
          </div>

          <div className="rd-industry-list">
            <div className="rd-industry-item">
              <span>01</span>
              <div>
                <h3>Ayurveda & Wellness</h3>
                <p>Herbal ingredients and traditional wellness applications.</p>
              </div>
              <span className="rd-industry-arrow">↗</span>
            </div>

            <div className="rd-industry-item">
              <span>02</span>
              <div>
                <h3>Cosmetics & Personal Care</h3>
                <p>Ingredient applications for personal care formulations.</p>
              </div>
              <span className="rd-industry-arrow">↗</span>
            </div>

            <div className="rd-industry-item">
              <span>03</span>
              <div>
                <h3>Food & Culinary</h3>
                <p>Exploring ingredient characteristics and culinary uses.</p>
              </div>
              <span className="rd-industry-arrow">↗</span>
            </div>

            <div className="rd-industry-item">
              <span>04</span>
              <div>
                <h3>Nutraceuticals</h3>
                <p>Product knowledge for relevant ingredient applications.</p>
              </div>
              <span className="rd-industry-arrow">↗</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="rd-cta">
        <div className="rd-container rd-cta-inner">
          <div>
            <span className="rd-section-label">LET'S CONNECT</span>
            <h2>
              Looking for the right
              <br />
              <span>ingredient partner?</span>
            </h2>
            <p>
              Share your product requirements with our team to start a
              focused discussion around your sourcing and business needs.
            </p>
          </div>

          <Link to="/contact-us" className="rd-btn rd-btn-light">
            Get in Touch <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
