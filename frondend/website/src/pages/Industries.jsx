import { Link } from "react-router-dom";
import { Band, PageHead } from "../components/Shared";
import { INDUSTRIES } from "../data/content";
import { useProducts } from "../hooks/useProducts";
import { usePageTitle } from "../hooks/usePageTitle";
import { productSlug } from "../utils/slug";

export default function Industries() {
  usePageTitle("Industries We Serve", {
    description: "Herbal powders and botanicals for hair care, cosmetics, soaps, Ayurvedic brands, natural dyes and distributors.",
  });
  const { products } = useProducts();
  const byName = new Map(products.map((p) => [p.name.toLowerCase(), p]));

  return (
    <>
      <PageHead
        crumbs={[{ label: "Industries" }]}
        title="Industries we serve"
        text="Natural ingredients for hair care, cosmetics, soaps, Ayurvedic products, natural dyes and distribution."
      />

      <nav className="wrap ind-jump" aria-label="Jump to industry">
        {INDUSTRIES.map((ind) => (
          <a key={ind.slug} href={`#${ind.slug}`}>{ind.title}</a>
        ))}
      </nav>

      {INDUSTRIES.map((ind, i) => {
        const linked = ind.herbs.map((name) => byName.get(name.toLowerCase())).filter(Boolean);
        return (
          <section key={ind.slug} id={ind.slug} className={`ind-section${i % 2 ? " alt" : ""}`}>
            <div className="wrap split ind-split">
              <div>
                <p className="eyebrow">{String(i + 1).padStart(2, "0")} · Industry</p>
                <h2 className="sec-t">{ind.title}</h2>
                <p className="sec-s">{ind.text}</p>
                {linked.length > 0 && (
                  <>
                    <p className="ind-label">Related products</p>
                    <div className="ind-products">
                      {linked.map((p) => (
                        <Link key={p.id} to={`/products/${productSlug(p)}`}>{p.name}</Link>
                      ))}
                    </div>
                  </>
                )}
                <div className="cta" style={{ marginTop: 22 }}>
                  <Link className="btn" to={`/contact?product=${encodeURIComponent(ind.title)}`}>Enquire for {ind.title.toLowerCase()}</Link>
                </div>
              </div>
              <div className="ind-uses">
                <h3>Typical uses</h3>
                <ul className="chk">{ind.uses.map((u) => <li key={u}>{u}</li>)}</ul>
              </div>
            </div>
          </section>
        );
      })}

      <Band title="Don't see your industry?" text="Tell us what you make and we will suggest suitable ingredients." to="/contact" label="Talk to us" />
    </>
  );
}
