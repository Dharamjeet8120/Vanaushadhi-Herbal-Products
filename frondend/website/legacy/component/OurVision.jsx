
import { useEffect } from "react";
import { Link } from "react-router-dom";
import "../assets/css/our-vision.css";

const values = [
  {
    number: "01",
    icon: "✦",
    title: "Quality First",
    description:
      "We aim to deliver natural ingredients with a strong focus on quality, consistency, and customer expectations.",
    tag: "OUR STANDARD",
  },
  {
    number: "02",
    icon: "❋",
    title: "Nature Inspired",
    description:
      "We value the potential of nature-inspired ingredients and their role in diverse wellness and industrial applications.",
    tag: "OUR INSPIRATION",
  },
  {
    number: "03",
    icon: "◎",
    title: "Customer Focus",
    description:
      "We strive to understand our customers' needs and build dependable, long-term business relationships.",
    tag: "OUR PROMISE",
  },
  {
    number: "04",
    icon: "↗",
    title: "Continuous Growth",
    description:
      "We believe in learning, improving our processes, and adapting to the evolving needs of global markets.",
    tag: "OUR DIRECTION",
  },
];

const goals = [
  {
    number: "01",
    title: "Build Lasting Trust",
    text: "Develop meaningful partnerships through transparent communication and dependable service.",
  },
  {
    number: "02",
    title: "Expand Our Reach",
    text: "Explore opportunities to serve businesses across international markets and industries.",
  },
  {
    number: "03",
    title: "Encourage Responsible Growth",
    text: "Promote thoughtful sourcing, resource awareness, and continuous improvement throughout our business journey.",
  },
];

export default function OurVision() {
  useEffect(() => {
    const elements = document.querySelectorAll(".vision-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("vision-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("vision-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="our-vision-page">
      {/* HERO SECTION */}
      <section className="vision-hero">
        <div className="vision-hero-grid" aria-hidden="true" />
        <div className="vision-orb vision-orb-one" aria-hidden="true" />
        <div className="vision-orb vision-orb-two" aria-hidden="true" />

        <div className="vision-hero-inner">
          <div className="vision-hero-content">
            <div className="vision-eyebrow">
              <span className="vision-eyebrow-line" />
              OUR VISION & MISSION
            </div>

            <h1>
              Growing With Nature.
              <br />
              <span>Building Tomorrow.</span>
            </h1>

            <p className="vision-hero-description">
              Our vision is to build a trusted name in natural ingredients
              by bringing together quality, customer confidence, continuous
              improvement, and a forward-looking approach to global business.
            </p>

            <div className="vision-hero-actions">
              <a href="#our-vision-statement" className="vision-primary-btn">
                Explore Our Vision
                <span aria-hidden="true">↗</span>
              </a>

              <Link to="/our-products" className="vision-secondary-btn">
                Explore Products
              </Link>
            </div>

            <div className="vision-hero-note">
              <span className="vision-pulse-dot" />
              NATURE · QUALITY · TRUST
            </div>
          </div>

          <div className="vision-visual">
            <div className="vision-visual-ring vision-ring-outer" />
            <div className="vision-visual-ring vision-ring-middle" />
            <div className="vision-visual-ring vision-ring-inner" />

            <div className="vision-visual-center">
              <div className="vision-leaf-symbol">❋</div>
              <span>INSPIRED BY NATURE</span>
              <strong>Driven by Purpose</strong>
            </div>

            <div className="vision-floating-card vision-float-top">
              <span className="vision-float-icon">✦</span>
              <div>
                <strong>Quality</strong>
                <small>At every step</small>
              </div>
            </div>

            <div className="vision-floating-card vision-float-bottom">
              <span className="vision-float-icon">◎</span>
              <div>
                <strong>Trust</strong>
                <small>Built together</small>
              </div>
            </div>

            <div className="vision-visual-caption">
              <span>01 / OUR PURPOSE</span>
              <span>THE FUTURE STARTS HERE</span>
            </div>
          </div>
        </div>

        <a
          href="#our-vision-statement"
          className="vision-scroll-indicator"
          aria-label="Scroll to discover our vision"
        >
          <span />
          SCROLL TO DISCOVER
        </a>
      </section>

      {/* VISION STATEMENT */}
      <section
        className="vision-statement section-padding"
        id="our-vision-statement"
      >
        <div className="vision-section-heading vision-reveal">
          <span className="vision-section-label">01 — THE BIG PICTURE</span>
          <h2>
            A Clear Vision.
            <br />
            <span>A Meaningful Future.</span>
          </h2>
          <p>
            We see a future where nature-inspired ingredients, dependable
            partnerships, and responsible business practices create lasting
            value for customers and communities.
          </p>
        </div>

        <div className="vision-statement-panel vision-reveal">
          <div className="vision-panel-decoration" aria-hidden="true">
            <span>V</span>
          </div>

          <div className="vision-panel-content">
            <span className="vision-panel-kicker">OUR VISION STATEMENT</span>

            <h3>
              To become a trusted partner in the world of
              <span> natural ingredients.</span>
            </h3>

            <p>
              We aspire to grow through quality-focused practices, customer
              relationships, continuous learning, and an enduring respect
              for the potential of nature.
            </p>

            <div className="vision-panel-footer">
              <span className="vision-panel-line" />
              <span>OUR FUTURE, OUR RESPONSIBILITY</span>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION SECTION */}
      <section className="vision-mission-section section-padding">
        <div className="vision-mission-layout">
          <div className="vision-mission-intro vision-reveal">
            <span className="vision-section-label">02 — OUR MISSION</span>

            <h2>
              Purpose in
              <br />
              <span>Every Step.</span>
            </h2>

            <p>
              Our mission is to understand customer needs and work toward
              delivering reliable natural ingredient solutions through
              attentive service, consistent standards, and a commitment
              to improvement.
            </p>

            <div className="vision-mission-signature">
              <span className="vision-signature-icon">✳</span>
              <div>
                <strong>Guided by Purpose</strong>
                <span>Focused on long-term value</span>
              </div>
            </div>
          </div>

          <div className="vision-mission-cards">
            <article className="vision-mission-card vision-reveal">
              <span className="vision-card-number">01</span>
              <span className="vision-mission-icon">◇</span>
              <h3>Deliver with Care</h3>
              <p>
                Pay attention to product requirements, communication,
                and the details that matter to our customers.
              </p>
              <span className="vision-card-arrow">↗</span>
            </article>

            <article className="vision-mission-card vision-reveal">
              <span className="vision-card-number">02</span>
              <span className="vision-mission-icon">⌘</span>
              <h3>Improve Continuously</h3>
              <p>
                Learn from experience and pursue better ways to support
                quality, efficiency, and customer satisfaction.
              </p>
              <span className="vision-card-arrow">↗</span>
            </article>

            <article className="vision-mission-card vision-reveal">
              <span className="vision-card-number">03</span>
              <span className="vision-mission-icon">◎</span>
              <h3>Grow Through Trust</h3>
              <p>
                Build lasting business relationships through respect,
                responsiveness, and responsible decision-making.
              </p>
              <span className="vision-card-arrow">↗</span>
            </article>

            <article className="vision-mission-card vision-reveal">
              <span className="vision-card-number">04</span>
              <span className="vision-mission-icon">✧</span>
              <h3>Think Beyond Today</h3>
              <p>
                Remain open to new ideas, changing markets, and
                opportunities for responsible long-term growth.
              </p>
              <span className="vision-card-arrow">↗</span>
            </article>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="vision-values-section section-padding">
        <div className="vision-values-heading vision-reveal">
          <span className="vision-section-label">03 — WHAT GUIDES US</span>
          <h2>
            Our Values.
            <span> Our Foundation.</span>
          </h2>
          <p>
            The principles that shape how we work, how we collaborate,
            and how we aim to move forward.
          </p>
        </div>

        <div className="vision-values-grid">
          {values.map((value, index) => (
            <article
              className="vision-value-card vision-reveal"
              key={value.number}
              style={{ "--card-index": index }}
            >
              <div className="vision-value-card-top">
                <span className="vision-value-number">{value.number}</span>
                <span className="vision-value-icon">{value.icon}</span>
              </div>

              <span className="vision-value-tag">{value.tag}</span>
              <h3>{value.title}</h3>
              <p>{value.description}</p>

              <div className="vision-value-bottom">
                <span />
                <span className="vision-value-arrow">↗</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* LONG-TERM GOALS */}
      <section className="vision-goals-section section-padding">
        <div className="vision-goals-heading vision-reveal">
          <span className="vision-section-label">04 — THE ROAD AHEAD</span>
          <h2>
            Moving Forward,
            <br />
            <span>With Intention.</span>
          </h2>
          <p>
            Our long-term direction is shaped by practical priorities
            and a commitment to creating value over time.
          </p>
        </div>

        <div className="vision-goals-list">
          {goals.map((goal, index) => (
            <article
              className="vision-goal-item vision-reveal"
              key={goal.number}
              style={{ "--card-index": index }}
            >
              <span className="vision-goal-number">{goal.number}</span>

              <div className="vision-goal-content">
                <h3>{goal.title}</h3>
                <p>{goal.text}</p>
              </div>

              <span className="vision-goal-arrow" aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="vision-cta-section">
        <div className="vision-cta-glow" aria-hidden="true" />

        <div className="vision-cta-content vision-reveal">
          <span className="vision-section-label">LET'S BUILD WHAT'S NEXT</span>

          <h2>
            A Better Future
            <br />
            Starts with <span>Partnership.</span>
          </h2>

          <p>
            Discover our products and connect with us to discuss your
            business requirements.
          </p>

          <div className="vision-cta-actions">
            <Link to="/contact-us" className="vision-primary-btn">
              Connect With Us
              <span aria-hidden="true">↗</span>
            </Link>

            <Link to="/our-products" className="vision-cta-text-link">
              Discover Our Products <span>→</span>
            </Link>
          </div>
        </div>

        <div className="vision-cta-watermark" aria-hidden="true">
          V
        </div>
      </section>
    </main>
  );
}
