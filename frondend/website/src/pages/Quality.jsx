import { Link } from "react-router-dom";
import { Band, NumberedSteps, PageHead, SectionHead } from "../components/Shared";
import { PACKAGING, PROCESS, QUALITY_PARAMETERS } from "../data/content";
import { usePageTitle } from "../hooks/usePageTitle";
import { useCertifications } from "../hooks/useSiteContent";

export default function Quality() {
  const CERTIFICATIONS = useCertifications();
  usePageTitle("Quality & Sourcing", {
    description: "How RS Vediq International sources, processes, checks and packs herbal powders for export.",
  });

  return (
    <>
      <PageHead
        crumbs={[{ label: "Quality & Sourcing" }]}
        title="Quality & sourcing"
        text="What we check, how we prepare each lot, and how your order is packed for export."
      />

      <section>
        <div className="wrap split">
          <div>
            <p className="eyebrow">Our approach</p>
            <h2 className="sec-t">Agree first, then deliver exactly that.</h2>
            <p className="sec-s">
              Natural ingredients vary with the season, the region and the harvest. That is why every order starts with an agreed specification — the colour, fineness, moisture and packing you need — and every lot is checked against it before it leaves.
            </p>
            <p className="sec-s" style={{ marginBottom: 0 }}>
              If you already have an approved sample or a specification sheet from your current supplier, send it to us and we will match our offer to it.
            </p>
          </div>
          <ul className="chk">
            <li>Specification agreed in writing before order</li>
            <li>Single herbs with no added fillers or colours</li>
            <li>Lot checked before packing</li>
            <li>Lined, sealed export packaging</li>
            <li>Export documents prepared with the shipment</li>
          </ul>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <SectionHead eyebrow="Process" title="From raw herb to finished powder" text="The steps every lot goes through before dispatch." />
          <NumberedSteps items={PROCESS} />
        </div>
      </section>

      <section>
        <div className="wrap">
          <SectionHead
            eyebrow="Specification"
            title="What we check"
            text="The parameters we agree with you and check on each lot. Test details for a specific product are shared on request."
          />
          <div className="table-card">
            <table className="dt spec">
              <thead>
                <tr><th>Parameter</th><th>What it means for your order</th></tr>
              </thead>
              <tbody>
                {QUALITY_PARAMETERS.map((q) => (
                  <tr key={q.name}><th>{q.name}</th><td>{q.text}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <SectionHead eyebrow="Packaging" title="Packing options" text="Chosen for the product, the quantity and the route to your warehouse." />
          <div className="pack-grid">
            {PACKAGING.map((p) => (
              <div className="pack" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap split">
          <div>
            <p className="eyebrow">Storage</p>
            <h2 className="sec-t">Keeping powders fresh</h2>
            <p className="sec-s">
              Herbal powders keep best in a cool, dry place away from direct sunlight, heat and moisture. Keep packs sealed when not in use and use a dry scoop. Store away from strong-smelling materials, as powders can absorb odours.
            </p>
          </div>
          <div>
            <p className="eyebrow">Documents</p>
            <h2 className="sec-t">Paperwork for your shipment</h2>
            <p className="sec-s">
              We prepare the export documents for each shipment. If your market or customer needs specific certificates or reports, tell us at the enquiry stage so we can confirm what can be provided for that product.
            </p>
            {CERTIFICATIONS.length > 0 && (
              <ul className="tags">{CERTIFICATIONS.map((c) => <li key={c.name}>{c.name}</li>)}</ul>
            )}
            <Link className="btn out" to="/contact">Ask about documents</Link>
          </div>
        </div>
      </section>

      <Band title="Have a specification to match?" text="Send us your spec sheet or sample details and we will reply with an offer." to="/contact" label="Send specification" />
    </>
  );
}
