import { Link } from "react-router-dom";
import { Band, Faq, NumberedSteps, PageHead, SectionHead } from "../components/Shared";
import { OEM_NEEDS, OEM_POINTS, OEM_SERVICES, OEM_STEPS, PACKAGING } from "../data/content";
import { usePageTitle } from "../hooks/usePageTitle";
import { useFaqs } from "../hooks/useSiteContent";

export default function OEM() {
  const FAQS = useFaqs();
  usePageTitle("OEM & Private Label", {
    description: "Private label and OEM herbal powders and blends from India — your brand, pack size and label.",
  });
  const oemFaqs = FAQS.filter((f) => f.group === "OEM & private label");

  return (
    <>
      <PageHead crumbs={[{ label: "OEM" }]} title="OEM and private label" text="Herbal powders and blends packed under your own brand." />

      <section>
        <div className="wrap split">
          <div>
            <p className="eyebrow">Your brand</p>
            <h2 className="sec-t">Launch or grow your herbal range — without your own processing unit.</h2>
            <p className="sec-s" style={{ marginBottom: 16 }}>
              We prepare herbal powders and blends to your specification and pack them in your branded packaging, so you can focus on selling.
            </p>
            <p className="sec-s" style={{ marginBottom: 24 }}>
              It works for new brands testing a product, as well as established brands adding a herbal line or switching suppliers.
            </p>
            <Link className="btn" to="/contact?product=OEM%20%2F%20Private%20label">Send OEM enquiry</Link>
          </div>
          <ul className="chk">{OEM_POINTS.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <SectionHead eyebrow="Services" title="What we can do for your brand" />
          <div className="pack-grid">
            {OEM_SERVICES.map((s) => (
              <div className="pack" key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <SectionHead eyebrow="Process" title="How private label works" text="Five steps from your idea to a shipment under your brand." />
          <NumberedSteps items={OEM_STEPS} />
        </div>
      </section>

      <section className="alt">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Getting started</p>
            <h2 className="sec-t">What to send us</h2>
            <p className="sec-s">Share as much as you have — we will help with the rest.</p>
          </div>
          <ul className="chk">{OEM_NEEDS.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      <section>
        <div className="wrap">
          <SectionHead eyebrow="Packaging" title="Packing formats" />
          <div className="pack-grid">
            {PACKAGING.map((p) => (
              <div className="pack" key={p.title}><h3>{p.title}</h3><p>{p.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      {oemFaqs.length > 0 && (
        <section className="alt">
          <div className="wrap faq-split">
            <div>
              <p className="eyebrow">FAQ</p>
              <h2 className="sec-t">Private label questions</h2>
              <Link className="btn out sm" to="/faq">All FAQs</Link>
            </div>
            <Faq items={oemFaqs} />
          </div>
        </section>
      )}

      <Band title="Ready to build your brand?" text="Share your product idea, quantity and market." to="/contact?product=OEM%20%2F%20Private%20label" label="Start an OEM enquiry" />
    </>
  );
}
