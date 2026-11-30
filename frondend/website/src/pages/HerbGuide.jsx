import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Band, PageHead } from "../components/Shared";
import { useProducts } from "../hooks/useProducts";
import { usePageTitle } from "../hooks/usePageTitle";
import { herbEntries } from "../utils/herbs";
import { getImageUrl } from "../utils/imageUrl";
import { productSlug } from "../utils/slug";

export default function HerbGuide() {
  usePageTitle("Herb Guide", {
    description: "Botanical names, plant parts used and common uses of henna, indigo, amla, reetha, shikakai, neem and other Indian herbs.",
  });
  const { products, loading } = useProducts();
  const [q, setQ] = useState("");

  const herbs = useMemo(() => herbEntries(products), [products]);
  const term = q.trim().toLowerCase();
  const list = herbs.filter((h) => !term || [h.name, h.botanical, h.part, ...h.uses].join(" ").toLowerCase().includes(term));

  return (
    <>
      <PageHead
        crumbs={[{ label: "Herb Guide" }]}
        title="Herb guide"
        text="A quick reference to the Indian herbs we work with — botanical names, the part of the plant used, and how they are commonly used."
      />

      <section style={{ paddingTop: 36 }}>
        <div className="wrap">
          <div className="hg-tools">
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search herb, botanical name or use (e.g. hair colour)…"
              aria-label="Search herbs"
            />
            <div className="hg-index">
              {herbs.map((h) => <a key={h.key} href={`#${h.key}`}>{h.name}</a>)}
            </div>
          </div>

          {loading && <p className="state" role="status">Loading herb guide…</p>}

          <div className="hg-list">
            {list.map((h) => {
              const img = h.product?.imageUrl ? getImageUrl(h.product.imageUrl) : "";
              return (
                <article key={h.key} id={h.key} className="hg-card">
                  <div className="hg-media">
                    {img ? <img src={img} alt={`${h.name}`} loading="lazy" /> : <span>{h.name.charAt(0)}</span>}
                  </div>
                  <div className="hg-body">
                    <h2>{h.name}</h2>
                    {h.botanical && <em>{h.botanical}</em>}
                    {(h.part || h.color) && (
                      <dl className="hg-facts">
                        {h.part && <div><dt>Part used</dt><dd>{h.part}</dd></div>}
                        {h.color && <div><dt>Powder colour</dt><dd>{h.color}</dd></div>}
                      </dl>
                    )}
                    {h.about && <p>{h.about}</p>}
                    {h.uses.length > 0 && <ul className="tags">{h.uses.map((u) => <li key={u}>{u}</li>)}</ul>}
                    <div className="hg-actions">
                      {h.product ? (
                        <Link className="btn sm" to={`/products/${productSlug(h.product)}`}>View {h.product.name}</Link>
                      ) : (
                        <Link className="btn sm" to={`/contact?product=${encodeURIComponent(h.productName)}`}>Enquire for {h.productName}</Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
            {!loading && herbs.length === 0 && (
              <p className="state">The herb guide is being updated. <Link to="/products">Browse our products</Link> in the meantime.</p>
            )}
            {herbs.length > 0 && list.length === 0 && <p className="state">No herb matches “{q}”.</p>}
          </div>

          <p className="note hg-note">
            This guide describes traditional and common commercial uses of these herbs for general information. It is not medical advice, and product claims for your market are the responsibility of the brand selling the finished product.
          </p>
        </div>
      </section>

      <Band title="Need one of these herbs in bulk?" text="Tell us the herb, quantity and destination." to="/contact" label="Request a quote" />
    </>
  );
}
