
import "../assets/css/about-company.css";
import { Link } from "react-router-dom";

const companyValues = [
    {
        number: "01",
        title: "Integrity",
        description:
            "Building trust through honesty, transparency, and responsible business practices.",
    },
    {
        number: "02",
        title: "Quality",
        description:
            "Committed to premium-quality products and dependable export solutions.",
    },
    {
        number: "03",
        title: "Customer Focus",
        description:
            "Understanding customer needs and working toward reliable, long-term relationships.",
    },
    {
        number: "04",
        title: "Sustainability",
        description:
            "Supporting environmentally conscious choices and responsible wellness practices.",
    },
];

const productCategories = [
    "Ayurvedic Powders",
    "Herbal Extracts",
    "Natural Oils",
    "Lifestyle Wellness Products",
];

export default function AboutCompany() {
    return (
        <main className="about-company">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="about-hero-content">
                    <span className="about-eyebrow">
                        OUR COMPANY
                    </span>

                    <h1>
                        Nature's Wisdom.
                        <br />
                        <span>Wellness for the World.</span>
                    </h1>

                    <p>
                        Bringing India's Ayurvedic heritage to the world
                        through natural wellness products, quality, and
                        a commitment to holistic living.
                    </p>

                    <Link to="/company-overview" className="about-btn">
                        <span className="about-btn-text">Discover Our Company</span>
                        <span className="about-btn-icon" aria-hidden="true">↗</span>
                    </Link>
                </div>

                <div className="about-hero-visual">
                    <div className="about-orbit about-orbit-one" />
                    <div className="about-orbit about-orbit-two" />

                    <div className="about-leaf-symbol" aria-hidden="true">
                        <svg
                            viewBox="0 0 200 200"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M165 28C94 29 43 53 35 111C31 140 52 163 79 159C137 151 163 92 165 28Z"
                                fill="#C7DDB5"
                            />
                            <path
                                d="M35 171C57 122 93 86 145 48"
                                stroke="#315D3D"
                                strokeWidth="5"
                                strokeLinecap="round"
                            />
                            <path
                                d="M79 125L75 91M105 101L105 72M58 146L36 127"
                                stroke="#315D3D"
                                strokeWidth="4"
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>

                    <div className="about-visual-caption">
                        <span className="about-caption-dot" />
                        Rooted in Nature. Inspired by Tradition.
                    </div>
                </div>
            </section>

            {/* Company Overview */}
            <section
                className="about-overview"
                id="company-overview"
            >
                <div className="about-section-label">
                    <span>01</span>
                    <span>WHO WE ARE</span>
                </div>

                <div className="about-overview-grid">
                    <div>
                        <h2>
                            Introducing
                            <br />
                            <span>R.S. Vediq International</span>
                        </h2>
                    </div>

                    <div className="about-overview-copy">
                        <p>
                            R.S. Vediq International is a trusted exporter
                            of Ayurvedic powders, herbal extracts, natural
                            oils, and lifestyle wellness products.
                        </p>

                        <p>
                            Rooted in India's centuries-old Ayurvedic
                            tradition, we provide authentic, eco-friendly,
                            and premium-quality solutions that promote
                            health, beauty, and holistic living.
                        </p>
                    </div>
                </div>

                <div className="about-product-strip">
                    {productCategories.map((product, index) => (
                        <div className="about-product-item" key={product}>
                            <span className="about-product-number">
                                0{index + 1}
                            </span>
                            <span>{product}</span>
                            <span className="about-product-arrow">↗</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="about-purpose">
                <div className="about-purpose-card about-vision">
                    <span className="about-purpose-number">02 / OUR VISION</span>

                    <div className="about-purpose-icon" aria-hidden="true">
                        ◎
                    </div>

                    <h2>Our Vision</h2>

                    <p>
                        To be a global leader in Ayurvedic and natural
                        wellness exports, recognized for quality,
                        sustainability, and innovation.
                    </p>
                </div>

                <div className="about-purpose-card about-mission">
                    <span className="about-purpose-number">03 / OUR MISSION</span>

                    <div className="about-purpose-icon" aria-hidden="true">
                        ↗
                    </div>

                    <h2>Our Mission</h2>

                    <p>
                        To deliver holistic wellness solutions that
                        respect tradition, embrace modern science, and
                        empower healthier lifestyles worldwide.
                    </p>
                </div>
            </section>

            {/* Core Values */}
            <section className="about-values">
                <div className="about-values-heading">
                    <div className="about-section-label">
                        <span>04</span>
                        <span>WHAT GUIDES US</span>
                    </div>

                    <h2>
                        Our Core Values
                        <span className="about-heading-dot">.</span>
                    </h2>

                    <p>
                        The principles that shape our approach to quality,
                        relationships, and responsible business.
                    </p>
                </div>

                <div className="about-values-grid">
                    {companyValues.map((value) => (
                        <article className="about-value-card" key={value.title}>
                            <span className="about-value-number">
                                {value.number}
                            </span>

                            <div className="about-value-line" />

                            <h3>{value.title}</h3>
                            <p>{value.description}</p>
                        </article>
                    ))}
                </div>
            </section>

            {/* Closing Section */}
            <section className="about-closing">
                <div>
                    <span className="about-eyebrow">
                        R.S. VEDIQ INTERNATIONAL
                    </span>

                    <h2>
                        Tradition at Heart.
                        <br />
                        Wellness in Every Step.
                    </h2>

                    <p>
                        Inspired by Ayurveda. Committed to quality.
                        Focused on holistic well-being.
                    </p>
                </div>

                <div className="about-closing-mark" aria-hidden="true">
                    <svg
                        viewBox="0 0 100 100"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M80 12C43 13 17 29 18 58C19 75 31 84 45 77C68 66 78 40 80 12Z"
                            fill="#C7DDB5"
                        />
                        <path
                            d="M18 88C32 59 48 39 71 24"
                            stroke="#315D3D"
                            strokeWidth="3"
                            strokeLinecap="round"
                        />
                    </svg>
                </div>
            </section>
        </main>
    );
}
