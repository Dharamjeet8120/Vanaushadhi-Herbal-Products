import { CONTACT } from "../config";
import EnquiryForm from "../component/EnquiryForm";
import "../assets/css/pages.css";

export default function Contact() {
  return (
    <main className="page">
      <section className="page-hero">
        <p className="page-eyebrow">GET IN TOUCH</p>
        <h1>Contact Us</h1>
        <p>
          Share your requirements and we'll get back to you with the
          details you need.
        </p>
      </section>

      <section className="page-section contact-wrap">
        <div className="contact-card">
          <p>
            <strong>Email:</strong>{" "}
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <br />
            <strong>Mobile:</strong>{" "}
            <a href={`tel:${CONTACT.phoneLink}`}>{CONTACT.phone}</a>
          </p>
          <EnquiryForm idPrefix="contact" />
        </div>
      </section>
    </main>
  );
}
