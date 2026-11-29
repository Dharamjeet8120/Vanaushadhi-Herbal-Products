import { useEffect, useRef, useState } from "react";
import { submitEnquiry } from "../services/enquiryService";
import "../assets/css/enquiry-modal.css";

const initialForm = { name: "", email: "", phone: "", message: "" };

export default function EnquiryForm({
  idPrefix = "enquiry",
  onSuccess,
  onLoadingChange,
}) {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const timerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const setBusy = (value) => {
    setLoading(value);
    onLoadingChange?.(value);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      message: formData.message.trim(),
    };

    if (
      !payload.name ||
      !payload.email ||
      !payload.phone ||
      !payload.message
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    setBusy(true);

    try {
      const result = await submitEnquiry(payload);

      setSuccess(
        result?.message || "Your enquiry has been submitted successfully!"
      );
      setFormData(initialForm);

      if (onSuccess) {
        timerRef.current = window.setTimeout(onSuccess, 1500);
      }
    } catch (err) {
      console.error("Enquiry submission error:", err);
      setError(
        err instanceof Error && err.message !== "Failed to fetch"
          ? err.message
          : "Unable to submit your enquiry. Please check your connection and try again."
      );
    } finally {
      setBusy(false);
    }
  };

  const field = (name) => `${idPrefix}-${name}`;

  return (
    <>
      {error && (
        <div className="enquiry-error" role="alert">
          {error}
        </div>
      )}

      {success && (
        <div className="enquiry-success" role="status">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="enquiry-form">
        <div className="enquiry-field">
          <label htmlFor={field("name")}>Full Name *</label>
          <input
            id={field("name")}
            name="name"
            type="text"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            maxLength={100}
            autoComplete="name"
            required
            disabled={loading}
          />
        </div>

        <div className="enquiry-field">
          <label htmlFor={field("email")}>Email Address *</label>
          <input
            id={field("email")}
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            maxLength={150}
            autoComplete="email"
            required
            disabled={loading}
          />
        </div>

        <div className="enquiry-field">
          <label htmlFor={field("phone")}>Phone Number *</label>
          <input
            id={field("phone")}
            name="phone"
            type="tel"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
            maxLength={20}
            autoComplete="tel"
            required
            disabled={loading}
          />
        </div>

        <div className="enquiry-field">
          <label htmlFor={field("message")}>Your Message *</label>
          <textarea
            id={field("message")}
            name="message"
            rows={4}
            placeholder="Tell us what you need..."
            value={formData.message}
            onChange={handleChange}
            maxLength={2000}
            required
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          className="enquiry-submit"
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit Enquiry"}
        </button>
      </form>
    </>
  );
}
