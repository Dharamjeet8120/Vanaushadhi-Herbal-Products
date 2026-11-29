import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Band, Faq, IconCards, ProductGrid, SectionHead, VisionMission } from "../components/Shared";
import {
  HIGHLIGHTS,
  INDUSTRIES,
  OEM_POINTS,
  PROCESS,
  STEPS,
  WHY_US,
} from "../data/content";
import { useProducts } from "../hooks/useProducts";
import { usePageTitle } from "../hooks/usePageTitle";
import { useCertifications, useFaqs } from "../hooks/useSiteContent";
import { herbEntries } from "../utils/herbs";
import { groupByCategory } from "../utils/categories";
import { getImageUrl } from "../utils/imageUrl";

const Arrow = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function Home() {
  usePageTitle("");
  const { products, categories, loading } = useProducts();
  const groups = useMemo(() => groupByCategory(products, categories), [products, categories]);
  const herbs = useMemo(() => herbEntries(products), [products]);
  const FAQS = useFaqs();
  const CERTIFICATIONS = useCertifications();

  return (
    <>
      <div className="hero">
        <div className="wrap">
          <div className="hc">
            <p className="eyebrow">Herbal powders · Extracts · Botanicals</p>
            <h1>Herbal powders and botanicals, exported from India.</h1>
            <p className="lead">
              RS Vediq International supplies Ayurvedic herbs, powders and natural ingredients to wholesalers, brands and manufacturers worldwide — packed to your specification, under our name or yours.
            </p>
            <div className="cta">
              <Link className="btn" to="/contact">Request a quote</Link>
              <Link className="btn out" to="/products">View products</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Highlights strip */}
      <div className="hl-strip">
        <div className="wrap hl-grid">
          {HIGHLIGHTS.map((h) => (
            <div className="hl" key={h.title}>
              <b>{h.title}</b>
              <span>{h.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      {groups.length > 0 && (
        <section>
          <div className="wrap">
            <SectionHead
              eyebrow="Our range"
              title="Shop by category"
              text="A focused range of natural ingredients for hair care, skin care, Ayurvedic and wellness products."
            />
            <div className="catcards">
              {groups.map((g) => {
                const withImg = g.products.find((p) => p.imageUrl);
                const img = withImg ? getImageUrl(withImg.imageUrl) : "";
                return (
                  <Link key={g.category} className="catcard" to={`/products?category=${encodeURIComponent(g.category)}`}>
                    <span className="catcard-img">{img ? <img src={img} alt="" loading="lazy" /> : null}</span>
                    <span className="catcard-body">
                      <b>{g.category}</b>
                      <small>
                        {g.description || g.products.slice(0, 3).map((p) => p.name).join(", ") + (g.products.length > 3 ? "…" : "")}
                      </small>
                      <u>
                        {g.products.length} product{g.products.length === 1 ? "" : "s"} <Arrow />
                      </u>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className={groups.length > 0 ? "alt" : ""}>
        <div className="wrap">
          <SectionHead eyebrow="Featured" title="Popular powders" text="Select a product for specifications and to send an enquiry." />
          <ProductGrid products={products.slice(0, 5)} loading={loading} />
          <p style={{ margin: "28px 0 0" }}>
            <Link className="btn out" to="/products">View all products</Link>
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <SectionHead
            eyebrow="Why RS Vediq"
            title="Why buyers work with us"
            text="We keep the things that matter to a buyer simple: the right material, agreed in writing, packed properly and shipped with the right papers."
          />
          <IconCards items={WHY_US} />
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <SectionHead
            eyebrow="Industries"
            title="Who we supply"
            text="Our herbs end up in hair colour, shampoos, face packs, soaps and Ayurvedic products around the world."
          />
          <div className="indcards">
            {INDUSTRIES.map((ind) => (
              <Link key={ind.slug} to={`/industries#${ind.slug}`} className="indcard">
                <b>{ind.title}</b>
                <span>{ind.short}</span>
                <u>Learn more <Arrow /></u>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap split">
          <div>
            <p className="eyebrow">About us</p>
            <h2 className="sec-t">Rooted in Ayurveda. Built for export.</h2>
            <p className="sec-s" style={{ marginBottom: 16 }}>
              RS Vediq International is an Indian export company bringing time-tested Ayurvedic herbs to buyers worldwide.
            </p>
            <p className="sec-s" style={{ marginBottom: 24 }}>
              We combine traditional ingredients with the practical things modern buyers need: clear specifications, careful packing and dependable communication.
            </p>
            <Link className="btn out" to="/about">More about us</Link>
          </div>
          <VisionMission />
        </div>
      </section>

      <section className="dark-band">
        <div className="wrap">
          <SectionHead
            eyebrow="From farm to shipment"
            title="How your order is prepared"
            text="Every lot goes through the same steps, so what arrives matches what we agreed."
          />
          <ol className="process">
            {PROCESS.map((p, i) => (
              <li key={p.title}>
                <span>{i + 1}</span>
                <b>{p.title}</b>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
          <p style={{ margin: "30px 0 0" }}>
            <Link className="btn light" to="/quality">Quality & sourcing</Link>
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <SectionHead eyebrow="Simple process" title="How an enquiry works" text="A simple path from your first message to delivery." />
          <div className="steps">
            {STEPS.map((s) => (
              <div className="step" key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap split">
          <div>
            <p className="eyebrow">OEM & private label</p>
            <h2 className="sec-t">Your brand, our herbs.</h2>
            <p className="sec-s" style={{ marginBottom: 24 }}>
              Want herbal products under your own label? We work with you on specification, blend, pack size and labelling for your market.
            </p>
            <Link className="btn" to="/oem">OEM and private label</Link>
          </div>
          <ul className="chk">{OEM_POINTS.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      {CERTIFICATIONS.length > 0 && (
        <section>
          <div className="wrap">
            <SectionHead eyebrow="Compliance" title="Registrations & certifications" center />
            <div className="certs">
              {CERTIFICATIONS.map((c) => (
                <div className="cert" key={c.name}><b>{c.name}</b><span>{c.text}</span></div>
              ))}
            </div>
          </div>
        </section>
      )}

      {herbs.length > 0 && (
      <section>
        <div className="wrap">
          <div className="row-head">
            <SectionHead eyebrow="Herb guide" title="Know your herbs" text="Botanical names, parts used and common uses of the herbs we supply." />
            <Link className="btn out sm" to="/herb-guide">Open herb guide</Link>
          </div>
          <div className="herbmini">
            {herbs.slice(0, 6).map((h) => (
              <Link key={h.key} to={`/herb-guide#${h.key}`} className="herbmini-card">
                <b>{h.name}</b>
                <em>{h.botanical}</em>
                <span>{h.part}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      )}

      {FAQS.length > 0 && (
      <section className="alt">
        <div className="wrap faq-split">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 className="sec-t">Common questions</h2>
            <p className="sec-s">Quick answers about ordering, quality and shipping.</p>
            <Link className="btn out sm" to="/faq">All FAQs</Link>
          </div>
          <Faq items={FAQS.slice(0, 5)} />
        </div>
      </section>
      )}

      <Band title="Looking for a specific product?" text="Tell us what you need and we will reply with availability and next steps." to="/contact" label="Contact us" />
    </>
  );
}
