import { useEffect, useState } from "react";
import EnquiryForm from "./EnquiryForm";
import "../assets/css/enquiry-modal.css";

// Mount this only while it should be visible: the form then starts
// fresh every time and no "reset on open" effect is needed.
export default function EnquiryModal({ onClose }) {
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && !busy) onClose();
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [busy, onClose]);

  return (
    <div
      className="enquiry-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !busy) onClose();
      }}
    >
      <div
        className="enquiry-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-title"
      >
        <button
          type="button"
          className="enquiry-close"
          onClick={onClose}
          disabled={busy}
          aria-label="Close enquiry form"
        >
          &times;
        </button>

        <div className="enquiry-header">
          <h2 id="enquiry-title">Send an Enquiry</h2>
          <p>Fill in the details and we’ll get in touch.</p>
        </div>

        <EnquiryForm
          idPrefix="enquiry-modal"
          onSuccess={onClose}
          onLoadingChange={setBusy}
        />
      </div>
    </div>
  );
}
