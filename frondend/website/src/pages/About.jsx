import { Link } from "react-router-dom";
import { Band, IconCards, PageHead, SectionHead, Values, VisionMission } from "../components/Shared";
import { ABOUT_STORY, INDUSTRIES, WHAT_WE_DO, WHY_US } from "../data/content";
import { usePageTitle } from "../hooks/usePageTitle";
import { useCertifications } from "../hooks/useSiteContent";

export default function About() {
  const CERTIFICATIONS = useCertifications();
  usePageTitle("About Us");
  return (
    <>
      <PageHead
        crumbs={[{ label: "About Us" }]}
        title="About RS Vediq International"
        text="An Indian export company bringing Ayurvedic herbs and natural ingredients to buyers worldwide."
      />

      <section>
        <div className="wrap split about-intro">
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="sec-t">Tradition at heart. Wellness in every step.</h2>
            {ABOUT_STORY.map((p) => (
              <p className="sec-s" key={p.slice(0, 20)} style={{ marginBottom: 16 }}>{p}</p>
            ))}
          </div>
          <div className="about-card">
            <img src="/images/hero-farm.jpg" alt="Herb fields in India" loading="lazy" />
            <div>
              <b>Global Trade, Endless Possibilities</b>
              <span>Herbal powders, extracts, natural oils and Ayurvedic products from India.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <SectionHead eyebrow="What we do" title="Our range and services" />
          <div className="pack-grid">
            {WHAT_WE_DO.map((w) => (
              <div className="pack" key={w.title}><h3>{w.title}</h3><p>{w.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap split">
          <div>
            <p className="eyebrow">Direction</p>
            <h2 className="sec-t">Vision & mission</h2>
            <p className="sec-s">Where we are going, and what we do every day to get there.</p>
          </div>
          <VisionMission />
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <SectionHead eyebrow="Values" title="What we stand for" text="The principles behind how we source, pack and ship." />
          <Values />
        </div>
      </section>

      <section>
        <div className="wrap">
          <SectionHead eyebrow="How we work" title="What you can expect from us" />
          <IconCards items={WHY_US} />
        </div>
      </section>

      <section className="alt">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Customers</p>
            <h2 className="sec-t">Who we work with</h2>
            <p className="sec-s" style={{ marginBottom: 24 }}>
              From small brands placing their first trial order to distributors buying regularly in bulk.
            </p>
            <Link className="btn out" to="/industries">Industries we serve</Link>
          </div>
          <ul className="chk">{INDUSTRIES.map((i) => <li key={i.slug}>{i.title}</li>)}</ul>
        </div>
      </section>

      {CERTIFICATIONS.length > 0 && (
        <section>
          <div className="wrap">
            <SectionHead eyebrow="Compliance" title="Registrations & certifications" />
            <div className="certs">
              {CERTIFICATIONS.map((c) => (
                <div className="cert" key={c.name}><b>{c.name}</b><span>{c.text}</span></div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Band title="Work with us" text="Send an enquiry for any product in our range — or ask about private label." to="/contact" label="Contact us" />
    </>
  );
}
