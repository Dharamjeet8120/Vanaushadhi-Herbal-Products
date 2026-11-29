import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import ProductGallery from "../components/ProductGallery";
import { PageHead, ProductCard } from "../components/Shared";
import { CONTACT } from "../config";
import { useProducts } from "../hooks/useProducts";
import { usePageTitle } from "../hooks/usePageTitle";
import { splitLines, splitList } from "../utils/categories";
import { productSlug } from "../utils/slug";

export default function ProductDetails() {
  const { slug } = useParams();
  const { products, loading } = useProducts();
  const [copied, setCopied] = useState(false);
  const index = products.findIndex((p) => productSlug(p) === slug);
  const product = products[index];

  usePageTitle(product ? product.metaTitle || product.name : "Product", {
    exact: Boolean(product?.metaTitle),
    description: product?.metaDescription || product?.shortDescription,
  });

  if (loading) {
    return <section><div className="wrap"><p className="state" role="status">Loading product...</p></div></section>;
  }

  if (!product) {
    return (
      <>
        <PageHead crumbs={[{ label: "Products", to: "/products" }]} title="Product not found" text="We couldn't find this product." />
        <section><div className="wrap"><Link className="btn" to="/products">All products</Link></div></section>
      </>
    );
  }

  const images = [product.imageUrl, ...(Array.isArray(product.gallery) ? product.gallery : [])].filter(Boolean);
  const enquireUrl = `/contact?product=${encodeURIComponent(product.name)}&pid=${encodeURIComponent(product.id)}`;
  const pageUrl = typeof window !== "undefined" ? window.location.href : "";
  const waText = encodeURIComponent(`${product.name}${product.botanicalName ? ` (${product.botanicalName})` : ""} – RS Vediq International\n${pageUrl}`);
  const copyLink = () => {
    navigator.clipboard?.writeText(pageUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };
  const alt = `${product.name}${product.botanicalName ? ` (${product.botanicalName})` : ""}`;
  const benefits = splitLines(product.keyBenefits);
  const applications = splitList(product.applications);

  const rows = [
    ["Botanical name", product.botanicalName],
    ["Category", product.category],
    ["Plant part used", product.plantPartUsed],
    ["Form", product.form],
    ["Appearance", product.appearance],
    ["Packaging", product.packaging || "Tell us your requirement"],
    ["Storage instructions", product.storageInstructions],
  ].filter(([, value]) => value);

  // Other products from the same category first.
  const others = products.filter((p) => p.id !== product.id);
  const sameCategory = others.filter((p) => p.category === product.category);
  const related = [...sameCategory, ...others.filter((p) => p.category !== product.category)].slice(0, 4);

  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <div className="crumb">
            <Link to="/">Home</Link> / <Link to="/products">Products</Link>
            {product.category && <> / <Link to={`/products?category=${encodeURIComponent(product.category)}`}>{product.category}</Link></>}
            {" / "}{product.name}
          </div>
          <h1>{product.name}</h1>
          {product.botanicalName && <p style={{ fontStyle: "italic" }}>{product.botanicalName}</p>}
          {product.shortDescription && <p className="pshort">{product.shortDescription}</p>}
        </div>
      </div>

      <section style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="detail">
            <ProductGallery images={images} alt={alt} />
            <div>
              <table className="dt">
                <tbody>
                  <tr><th>Product</th><td>{product.name}</td></tr>
                  {rows.map(([label, value]) => <tr key={label}><th>{label}</th><td>{value}</td></tr>)}
                </tbody>
              </table>
              <div className="enq-box">
                <div>
                  <b>Interested in {product.name}?</b>
                  <p>Get price, specifications and samples for bulk orders. We usually reply within 24 hours.</p>
                </div>
                <div className="cta">
                  <Link className="btn" to={enquireUrl}>Enquire about this product</Link>
                  <a className="btn out" href={`https://wa.me/${CONTACT.phoneLink.replace(/\D/g, "")}?text=${encodeURIComponent(`Hello, I am interested in ${product.name}. ${pageUrl}`)}`} target="_blank" rel="noreferrer">
                    WhatsApp us
                  </a>
                </div>
                <p className="note">Or write to {CONTACT.email} or call {CONTACT.phone}.</p>
              </div>
              <div className="share">
                <span>Share:</span>
                <a href={`https://wa.me/?text=${waText}`} target="_blank" rel="noreferrer">WhatsApp</a>
                <a href={`mailto:?subject=${encodeURIComponent(product.name)}&body=${encodeURIComponent(pageUrl)}`}>Email</a>
                <button type="button" onClick={copyLink}>{copied ? "Link copied ✓" : "Copy link"}</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {(product.description || benefits.length > 0 || applications.length > 0) && (
        <section className="alt">
          <div className="wrap split">
            <div>
              {product.description && (
                <>
                  <h2 className="sec-t">About this product</h2>
                  <p style={{ margin: "0 0 28px", whiteSpace: "pre-line" }}>{product.description}</p>
                </>
              )}
              {applications.length > 0 && (
                <>
                  <h2 className="sec-t" style={{ fontSize: "1.4rem" }}>Applications</h2>
                  <ul className="tags">{applications.map((a) => <li key={a}>{a}</li>)}</ul>
                </>
              )}
            </div>
            {benefits.length > 0 && (
              <div>
                <h2 className="sec-t" style={{ fontSize: "1.4rem" }}>Key benefits</h2>
                <ul className="chk">{benefits.map((b) => <li key={b}>{b}</li>)}</ul>
              </div>
            )}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="rel">
          <div className="wrap">
            <h2>Other products</h2>
            <div className="grid">{related.map((p) => <ProductCard product={p} key={p.id} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
