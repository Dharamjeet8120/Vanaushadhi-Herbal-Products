import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Faq, PageHead } from "../components/Shared";
import { useCompany } from "../hooks/useCompany";
import { useProducts } from "../hooks/useProducts";
import { usePageTitle } from "../hooks/usePageTitle";
import { useFaqs } from "../hooks/useSiteContent";
import { NetworkError, submitEnquiry } from "../services/enquiryService";

const EMPTY = {
  name: "", email: "", phone: "", company: "", country: "",
  quantity: "", product: "Not sure yet", message: "",
  website: "", // spam trap — insaan ko dikhta nahi
};

export default function Contact() {
  const CONTACT = useCompany();
  const FAQS = useFaqs();
  // Ordering / Shipping wale sawaal; admin ne group naam badle hon to pehle 5
  const orderingFaqs = FAQS.filter((f) => f.group === "Ordering" || f.group === "Shipping & payment");
  const contactFaqs = orderingFaqs.length ? orderingFaqs : FAQS.slice(0, 5);
  usePageTitle("Contact Us");
  const [params] = useSearchParams();
  const { products } = useProducts();
  const names = products.map((p) => p.name);
  const [form, setForm] = useState({ ...EMPTY, product: params.get("product") || EMPTY.product });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | offline
  const [error, setError] = useState("");
  const [copyNote, setCopyNote] = useState(`Send this to ${CONTACT.email}.`);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const v = (key) => form[key].trim() || "-";
  const options = names.includes(form.product) || form.product === EMPTY.product ? names : [form.product, ...names];

  // The backend stores name, email, phone, subject and message, so the extra
  // details are written into the message text.
  const message =
    `Product: ${form.product}\nQuantity: ${v("quantity")}\nDestination country: ${v("country")}\n` +
    `Company: ${v("company")}\n\nMessage: ${v("message")}`;
  const subject = `Export enquiry: ${form.product}`.slice(0, 255);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.email.trim()) {
      setError("Please enter your name and email address.");
      return;
    }
    setStatus("sending");
    try {
      // Kis product ke baare mein hai — admin ko enquiry ke saath product dikhega
      const chosen = products.find((p) => p.name === form.product);
      await submitEnquiry({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        subject,
        message,
        productId: chosen ? Number(chosen.id) || null : null,
        productName: form.product !== EMPTY.product ? form.product.slice(0, 255) : null,
        sourcePage: (document.referrer || window.location.href).slice(0, 500),
        website: form.website,
      });
      setStatus("sent");
      setForm({ ...EMPTY });
    } catch (err) {
      if (err instanceof NetworkError) {
        setStatus("offline");
      } else {
        setStatus("idle");
        setError(err.message);
      }
    }
  };

  const emailText = `Hello ${CONTACT.companyName},\n\nI would like to enquire about the following.\n\n${message}\n\nName: ${v("name")}\nEmail: ${v("email")}\nPhone: ${v("phone")}\n`;
  const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailText)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(emailText);
      setCopyNote(`Copied. Paste it into an email to ${CONTACT.email}.`);
    } catch {
      setCopyNote(`Select the text above, copy it, and send it to ${CONTACT.email}.`);
    }
  };

  return (
    <>
      <PageHead crumbs={[{ label: "Contact Us" }]} title="Contact us" text="Tell us the product, quantity and destination country. We will reply with availability and next steps." />
      <section style={{ paddingTop: 40 }}>
        <div className="wrap cgrid">
          <div>
            {CONTACT.address && (
              <div className="cc">
                <h3>Office address</h3>
                <p style={{ whiteSpace: "pre-line" }}>{CONTACT.address}</p>
                {CONTACT.mapLink && (
                  <p><a href={CONTACT.mapLink} target="_blank" rel="noreferrer">Open in Google Maps →</a></p>
                )}
              </div>
            )}
            <div className="cc"><h3>Email</h3><p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p></div>
            <div className="cc">
              <h3>Mobile</h3>
              <p>
                <a href={`tel:${CONTACT.phoneLink}`}>{CONTACT.phone}</a>
                {CONTACT.alternatePhone && <>, <a href={`tel:${CONTACT.alternatePhoneLink}`}>{CONTACT.alternatePhone}</a></>}
              </p>
              {CONTACT.workingHours && <p className="muted-s">{CONTACT.workingHours}</p>}
            </div>
            {CONTACT.whatsappLink && (
              <div className="cc"><h3>WhatsApp</h3><p><a href={CONTACT.whatsappLink} target="_blank" rel="noreferrer">Chat on WhatsApp</a></p></div>
            )}
            <div className="cta">
              <a className="btn" href={`mailto:${CONTACT.email}?subject=Export%20enquiry`}>Email us</a>
              <a className="btn out" href={`tel:${CONTACT.phoneLink}`}>Call us</a>
            </div>
            <div className="tips">
              <h3>For a faster quote, include</h3>
              <ul className="chk">
                <li>Product name and specification</li>
                <li>Quantity (kg) and packaging</li>
                <li>Destination country / port</li>
                <li>Required documents, if any</li>
              </ul>
            </div>
          </div>

          <form onSubmit={submit} noValidate>
            <div className="r">
              <div><label htmlFor="fn">Your name *</label><input id="fn" value={form.name} onChange={set("name")} autoComplete="name" maxLength={255} /></div>
              <div><label htmlFor="fe">Email *</label><input id="fe" type="email" value={form.email} onChange={set("email")} autoComplete="email" maxLength={255} /></div>
            </div>
            <div className="r">
              <div><label htmlFor="fph">Phone</label><input id="fph" type="tel" value={form.phone} onChange={set("phone")} autoComplete="tel" maxLength={255} /></div>
              <div><label htmlFor="fc">Company</label><input id="fc" value={form.company} onChange={set("company")} autoComplete="organization" /></div>
            </div>
            <div className="r">
              <div><label htmlFor="fk">Destination country</label><input id="fk" value={form.country} onChange={set("country")} autoComplete="country-name" /></div>
              <div><label htmlFor="fq">Quantity needed</label><input id="fq" value={form.quantity} onChange={set("quantity")} placeholder="e.g. 500 kg" /></div>
            </div>
            <div>
              <label htmlFor="fp">Product</label>
              <select id="fp" value={form.product} onChange={set("product")}>
                <option>Not sure yet</option>
                {options.map((n) => <option key={n}>{n}</option>)}
              </select>
            </div>
            <div><label htmlFor="fm">Message</label><textarea id="fm" value={form.message} onChange={set("message")} maxLength={3000} /></div>
            {/* Spam trap: screen readers / users ko nahi dikhta, bots bhar dete hain */}
            <div className="hp" aria-hidden="true">
              <label htmlFor="fw">Website</label>
              <input id="fw" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
            </div>

            {error && <p className="note" role="alert" style={{ color: "#b42318", fontWeight: 700 }}>{error}</p>}
            {status === "sent" && <p className="note ok" role="status">Thank you. Your enquiry has been sent. We will reply soon.</p>}

            <button className="btn" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send enquiry"}
            </button>

            {status === "offline" && (
              <div className="eo on">
                <p className="note" role="alert">We could not reach our server. Please send this enquiry by email instead.</p>
                <label htmlFor="ft">Your enquiry</label>
                <textarea id="ft" value={emailText} readOnly />
                <div className="cta" style={{ marginTop: 10 }}>
                  <button className="btn out sm" type="button" onClick={copy}>Copy text</button>
                  <a className="btn sm" href={mail}>Open in email app</a>
                </div>
                <p className="note">{copyNote}</p>
              </div>
            )}
          </form>
        </div>
      </section>

      {CONTACT.mapEmbed && (
        <section className="map-sec" aria-label="Office location">
          <div className="wrap">
            <div className="map-card">
              <div className="map-info">
                <p className="eyebrow">Visit us</p>
                <h2 className="sec-t">Our office</h2>
                <p>{CONTACT.address}</p>
                {CONTACT.workingHours && <p className="muted-s">{CONTACT.workingHours}</p>}
                <div className="cta">
                  <a className="btn" href={CONTACT.mapLink} target="_blank" rel="noreferrer">Get directions</a>
                  {CONTACT.phone && <a className="btn out" href={`tel:${CONTACT.phoneLink}`}>Call {CONTACT.phone}</a>}
                </div>
              </div>
              <div className="map-frame">
                <iframe
                  title={`Map: ${CONTACT.companyName}`}
                  src={CONTACT.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {contactFaqs.length > 0 && (
      <section className="alt">
        <div className="wrap faq-split">
          <div>
            <p className="eyebrow">Before you write</p>
            <h2 className="sec-t">Ordering questions</h2>
            <p className="sec-s">Quick answers to what buyers usually ask first.</p>
          </div>
          <Faq items={contactFaqs} />
        </div>
      </section>
      )}
    </>
  );
}
