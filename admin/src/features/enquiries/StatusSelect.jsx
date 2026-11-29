import { ENQUIRY_STATUSES, statusMeta } from "../../services/enquiryService";

/** Rang wala status dropdown (table row aur drawer dono mein) */
export default function StatusSelect({ value, onChange, disabled, size = "sm" }) {
  const meta = statusMeta(value);
  return (
    <select
      className={`status-select status-select--${meta.tone} status-select--${size}`}
      value={meta.value}
      onChange={(event) => onChange(event.target.value)}
      disabled={disabled}
      aria-label="Enquiry status"
      onClick={(event) => event.stopPropagation()}
    >
      {ENQUIRY_STATUSES.map((s) => (
        <option key={s.value} value={s.value}>
          {s.label}
        </option>
      ))}
    </select>
  );
}
