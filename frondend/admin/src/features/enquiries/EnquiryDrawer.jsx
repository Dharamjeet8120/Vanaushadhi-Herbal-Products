import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  BoxIcon,
  CalendarIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  GlobeIcon,
  MailIcon,
  MessageIcon,
  NoteIcon,
  PhoneIcon,
  TrashIcon,
} from "../../components/common/Icons";
import { productEditPath } from "../../config/constants";
import { ENQUIRY_STATUSES } from "../../services/enquiryService";
import { timeAgo } from "../../utils/dateRange";
import { formatDate } from "../../utils/formatDate";
import { initials, whatsappLink } from "./enquiryFilters";

function CopyButton({ value }) {
  const [copied, setCopied] = useState(false);
  if (!value) return null;
  return (
    <button
      type="button"
      className="copy-btn"
      onClick={() => {
        navigator.clipboard?.writeText(value).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1400);
        });
      }}
    >
      {copied ? <><CheckIcon width={12} height={12} /> Copied</> : "Copy"}
    </button>
  );
}

export default function EnquiryDrawer({
  enquiry,
  position,
  total,
  busy,
  onPrev,
  onNext,
  onClose,
  onDelete,
  onStatusChange,
  onSaveNotes,
}) {
  const [notes, setNotes] = useState(enquiry.adminNotes || "");
  const [lastId, setLastId] = useState(enquiry.id);
  if (lastId !== enquiry.id) {
    setLastId(enquiry.id);
    setNotes(enquiry.adminNotes || "");
  }
  const notesChanged = notes.trim() !== (enquiry.adminNotes || "").trim();

  useEffect(() => {
    function onKey(event) {
      if (event.target.closest?.("textarea, input, select")) return;
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft" && onPrev) onPrev();
      if (event.key === "ArrowRight" && onNext) onNext();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onPrev, onNext]);

  const wa = whatsappLink(enquiry.phone);
  const replySubject = encodeURIComponent(`Re: ${enquiry.subject || "Your enquiry"}`);
  const replyBody = encodeURIComponent(
    `Dear ${enquiry.name || "Customer"},\n\nThank you for your enquiry${enquiry.productName ? ` about ${enquiry.productName}` : ""}.\n\n\n---\nYour message:\n${enquiry.message || ""}`
  );
  const status = enquiry.status || "NEW";

  return (
    <div className="drawer-backdrop" onMouseDown={onClose}>
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Enquiry details"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="drawer-head">
          <div className="drawer-nav">
            <button type="button" className="icon-btn" onClick={onPrev} disabled={!onPrev} aria-label="Previous enquiry">
              <ChevronLeftIcon width={18} height={18} />
            </button>
            <span>
              {position} / {total}
            </span>
            <button type="button" className="icon-btn" onClick={onNext} disabled={!onNext} aria-label="Next enquiry">
              <ChevronRightIcon width={18} height={18} />
            </button>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <CloseIcon width={20} height={20} />
          </button>
        </header>

        <div className="drawer-body">
          <div className="drawer-person">
            <span className="enq-avatar enq-avatar--lg">{initials(enquiry.name)}</span>
            <div>
              <h2>{enquiry.name || "Unknown customer"}</h2>
              <p>
                <CalendarIcon width={14} height={14} /> {formatDate(enquiry.createdAt)}
                {enquiry.createdAt && <span className="cell-muted"> · {timeAgo(enquiry.createdAt)}</span>}
              </p>
            </div>
          </div>

          <div className="drawer-status">
            <span>Status</span>
            <div className="status-pills" role="group" aria-label="Status">
              {ENQUIRY_STATUSES.map((s) => (
                <button
                  type="button"
                  key={s.value}
                  disabled={busy}
                  className={`status-pill status-pill--${s.tone}${status === s.value ? " active" : ""}`}
                  onClick={() => status !== s.value && onStatusChange(enquiry, s.value)}
                  aria-pressed={status === s.value}
                >
                  {s.label}
                </button>
              ))}
            </div>
            {enquiry.statusUpdatedAt && (
              <small className="cell-muted">Last changed {timeAgo(enquiry.statusUpdatedAt)}</small>
            )}
          </div>

          <dl className="drawer-details">
            <div>
              <dt>
                <MailIcon width={15} height={15} /> Email
              </dt>
              <dd>
                {enquiry.email ? <a href={`mailto:${enquiry.email}`}>{enquiry.email}</a> : "—"}
                <CopyButton value={enquiry.email} />
              </dd>
            </div>
            <div>
              <dt>
                <PhoneIcon width={15} height={15} /> Phone
              </dt>
              <dd>
                {enquiry.phone ? <a href={`tel:${enquiry.phone}`}>{enquiry.phone}</a> : "—"}
                <CopyButton value={enquiry.phone} />
              </dd>
            </div>
            <div>
              <dt>
                <MessageIcon width={15} height={15} /> Subject
              </dt>
              <dd>{enquiry.subject || "(No subject)"}</dd>
            </div>
            {enquiry.productName && (
              <div>
                <dt>
                  <BoxIcon width={15} height={15} /> Product
                </dt>
                <dd>
                  {enquiry.productId ? (
                    <Link to={productEditPath(enquiry.productId)}>{enquiry.productName}</Link>
                  ) : (
                    enquiry.productName
                  )}
                </dd>
              </div>
            )}
            {enquiry.sourcePage && (
              <div>
                <dt>
                  <GlobeIcon width={15} height={15} /> From page
                </dt>
                <dd className="cell-muted" style={{ fontWeight: 500 }}>{enquiry.sourcePage}</dd>
              </div>
            )}
          </dl>

          <div className="drawer-message">
            <span>Message</span>
            <p>{enquiry.message || "No message."}</p>
          </div>

          <div className="drawer-notes">
            <label htmlFor="admin-notes">
              <NoteIcon width={15} height={15} /> Internal notes <small className="cell-muted">(sirf admin ko dikhte hain)</small>
            </label>
            <textarea
              id="admin-notes"
              rows={4}
              maxLength={5000}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Jaise: 28 Nov ko call kiya, 500 kg ka quote bhejna hai…"
            />
            <div className="drawer-notes-foot">
              <small className="cell-muted">{notes.length}/5000</small>
              <button
                type="button"
                className="btn btn--primary btn--sm"
                disabled={!notesChanged || busy}
                onClick={() => onSaveNotes(enquiry, notes)}
              >
                {busy ? "Saving…" : "Save notes"}
              </button>
            </div>
          </div>
        </div>

        <footer className="drawer-foot">
          {enquiry.email && (
            <a className="btn btn--primary" href={`mailto:${enquiry.email}?subject=${replySubject}&body=${replyBody}`}>
              <MailIcon width={16} height={16} /> Reply
            </a>
          )}
          {enquiry.phone && (
            <a className="btn btn--ghost" href={`tel:${enquiry.phone}`}>
              <PhoneIcon width={16} height={16} /> Call
            </a>
          )}
          {wa && (
            <a className="btn btn--ghost" href={wa} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          )}
          <button type="button" className="btn btn--danger-ghost" onClick={() => onDelete(enquiry)} style={{ marginLeft: "auto" }}>
            <TrashIcon width={16} height={16} /> Delete
          </button>
        </footer>
      </aside>
    </div>
  );
}
