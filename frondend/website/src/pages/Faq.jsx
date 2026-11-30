import { useState } from "react";
import { Link } from "react-router-dom";
import { Band, Faq as FaqList, PageHead } from "../components/Shared";
import { CONTACT } from "../config";
import { usePageTitle } from "../hooks/usePageTitle";
import { useFaqs } from "../hooks/useSiteContent";

export default function Faq() {
  usePageTitle("FAQs", { description: "Answers about ordering, samples, quality, shipping, payment and private label from RS Vediq International." });
  const FAQS = useFaqs();
  const [q, setQ] = useState("");
  const groups = [...new Set(FAQS.map((f) => f.group))];
  const term = q.trim().toLowerCase();
  const match = (f) => !term || (f.q + " " + f.a).toLowerCase().includes(term);
  const total = FAQS.filter(match).length;

  return (
    <>
      <PageHead crumbs={[{ label: "FAQs" }]} title="Frequently asked questions" text="Ordering, quality, shipping and private label — answered." />

      <section style={{ paddingTop: 36 }}>
        <div className="wrap faq-layout">
          <aside className="faq-side">
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions…" aria-label="Search FAQs" />
            <nav>
              {groups.map((g) => (
                <a key={g} href={`#faq-${g.toLowerCase().replace(/[^a-z]+/g, "-")}`}>{g}</a>
              ))}
            </nav>
            <div className="faq-ask">
              <b>Still have a question?</b>
              <p>Write to {CONTACT.email} or call {CONTACT.phone}.</p>
              <Link className="btn sm" to="/contact">Ask us</Link>
            </div>
          </aside>

          <div>
            {groups.map((g) => {
              const items = FAQS.filter((f) => f.group === g && match(f));
              if (!items.length) return null;
              return (
                <div key={g} className="faq-group" id={`faq-${g.toLowerCase().replace(/[^a-z]+/g, "-")}`}>
                  <h2>{g}</h2>
                  <FaqList items={items} />
                </div>
              );
            })}
            {total === 0 && <p className="state">No question matches “{q}”. <Link to="/contact">Ask us directly</Link>.</p>}
          </div>
        </div>
      </section>

      <Band title="Ready to order?" text="Send your product, quantity and destination for a quote." to="/contact" label="Request a quote" />
    </>
  );
}
