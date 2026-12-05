import { useEffect, useState } from "react";

import { MailIcon, PhoneIcon, RefreshIcon } from "../components/common/Icons";
import { useToast } from "../components/feedback/context";
import { fetchSettings, saveSettings } from "../services/settingsService";
import { getApiError } from "../utils/apiError";
import { embedFromUrl, isShortMapLink, resolveMapEmbed } from "../utils/mapEmbed";
import "../styles/products.css";

const FIELDS = [
  "companyName",
  "tagline",
  "address",
  "phone",
  "alternatePhone",
  "whatsapp",
  "email",
  "workingHours",
  "mapUrl",
  "mapEmbedUrl",
  "gstNumber",
  "iecNumber",
];

const EMPTY = { ...Object.fromEntries(FIELDS.map((f) => [f, ""])), showMap: true };

/** Website par dikhne wali company details — address, phone, email, WhatsApp, map. */
export default function SettingsPage() {
  const toast = useToast();
  const [form, setForm] = useState(EMPTY);
  const [saved, setSaved] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const apply = (data) => {
    const next = { ...Object.fromEntries(FIELDS.map((f) => [f, data?.[f] ?? ""])), showMap: data?.showMap !== false };
    setForm(next);
    setSaved(next);
    setError("");
  };
  const fail = (err) =>
    setError(getApiError(err, "Company details load nahi hui. Backend ka naya version chal raha hai? (GET /api/settings)"));

  function load() {
    setLoading(true);
    fetchSettings().then(apply).catch(fail).finally(() => setLoading(false));
  }

  useEffect(() => {
    fetchSettings().then(apply).catch(fail).finally(() => setLoading(false));
  }, []);

  const set = (key) => (event) => setForm((f) => ({ ...f, [key]: event.target.value }));
  const dirty = FIELDS.some((f) => (form[f] || "") !== (saved[f] || "")) || form.showMap !== saved.showMap;
  const map = form.showMap ? resolveMapEmbed(form) : "";
  const urlWorks = Boolean(embedFromUrl(form.mapUrl));
  const mapSource = embedFromUrl(form.mapEmbedUrl)
    ? "Embed code se"
    : urlWorks
      ? "Map URL se (exact jagah)"
      : form.address?.trim()
        ? "Address se (andaaze se)"
        : "";

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.companyName.trim()) {
      toast.error("Company name zaroori hai.");
      return;
    }
    setSaving(true);
    try {
      apply(await saveSettings(form));
      toast.success("Save ho gaya. Website par turant dikhega.");
    } catch (err) {
      toast.error(getApiError(err, "Save nahi hua."));
    } finally {
      setSaving(false);
    }
  }

  const phoneDigits = (form.whatsapp || form.phone || "").replace(/\D/g, "");

  return (
    <div>
      <header className="page-header">
        <div>
          <p className="eyebrow">Website</p>
          <h1>Company details</h1>
          <p className="page-subtitle">Address, phone, email aur WhatsApp — website ke header, footer aur Contact page par yahin se dikhte hain.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn--ghost" onClick={load} disabled={loading || saving}>
            <RefreshIcon width={16} height={16} /> Reload
          </button>
          <button type="submit" form="settings-form" className="btn btn--primary" disabled={saving || loading || !dirty}>
            {saving ? "Saving…" : "Save changes"}
          </button>
        </div>
      </header>

      {error && (
        <div className="alert" role="alert">
          <p>{error}</p>
          <button type="button" className="btn btn--ghost btn--sm" onClick={load}>Try again</button>
        </div>
      )}

      <div className="settings-layout">
        <form id="settings-form" className="list-card p-form settings-form" onSubmit={handleSubmit}>
          <h2 className="settings-h">Company</h2>
          <div className="f-grid">
            <div className="f-field">
              <label htmlFor="s-name">Company name <span className="f-req">*</span></label>
              <input id="s-name" value={form.companyName} onChange={set("companyName")} maxLength={150} required disabled={loading} />
            </div>
            <div className="f-field">
              <label htmlFor="s-tag">Tagline</label>
              <input id="s-tag" value={form.tagline} onChange={set("tagline")} maxLength={200} disabled={loading} placeholder="Global Trade Endless Possibilities" />
            </div>
          </div>

          <h2 className="settings-h">Address</h2>
          <div className="f-field">
            <label htmlFor="s-addr">Office address</label>
            <textarea id="s-addr" rows={3} value={form.address} onChange={set("address")} maxLength={1000} disabled={loading} placeholder="Office No., building, sector, city, state, PIN" />
          </div>
          <h2 className="settings-h">Map</h2>
          <label className="switch">
            <input type="checkbox" checked={form.showMap} onChange={(e) => setForm((f) => ({ ...f, showMap: e.target.checked }))} disabled={loading} />
            <span className="switch-track" />
            <span>
              <strong>{form.showMap ? "Contact page par map dikhega" : "Map band hai"}</strong>
            </span>
          </label>
          <div className="f-field" style={{ marginTop: 12 }}>
            <label htmlFor="s-map">Google Maps URL</label>
            <input id="s-map" type="url" value={form.mapUrl} onChange={set("mapUrl")} maxLength={1000} disabled={loading} placeholder="https://www.google.com/maps/place/…" />
            <small className="f-hint">
              Computer par Google Maps mein apna office kholein aur <b>browser ke upar address bar wala poora link</b> copy karke yahan paste karein.
              Isi se map ki exact jagah aur website ka "Get directions" button dono chalenge.
            </small>
            {form.mapUrl && isShortMapLink(form.mapUrl) && (
              <small className="f-warn">
                Ye short link (maps.app.goo.gl) hai — directions ke liye chalega, lekin isse map ki jagah nahi nikalti. Map address se banega.
                Exact pin chahiye to browser ke address bar wala lamba link daalein, ya neeche embed code.
              </small>
            )}
            {form.mapUrl && !isShortMapLink(form.mapUrl) && !urlWorks && (
              <small className="f-warn">Ye Google Maps ka link nahi lag raha. Link https://www.google.com/maps/… se shuru hona chahiye.</small>
            )}
          </div>
          <div className="f-field">
            <label htmlFor="s-embed">Map embed code (optional)</label>
            <textarea id="s-embed" rows={2} value={form.mapEmbedUrl} onChange={set("mapEmbedUrl")} maxLength={2000} disabled={loading || !form.showMap} placeholder='<iframe src="https://www.google.com/maps/embed?pb=..."></iframe>' />
            <small className="f-hint">
              Zaroorat nahi hai agar upar Map URL daal diya. Doosra tareeka: Google Maps → apna office → Share → <b>Embed a map</b> → COPY HTML, aur yahan paste karein.
            </small>
          </div>
          {map && mapSource && <p className="cell-muted settings-map-src">Map preview · {mapSource}</p>}
          {map && (
            <div className="settings-map">
              <iframe title="Map preview" src={map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          )}

          <h2 className="settings-h">Contact</h2>
          <div className="f-grid">
            <div className="f-field">
              <label htmlFor="s-phone">Mobile</label>
              <input id="s-phone" type="tel" value={form.phone} onChange={set("phone")} maxLength={30} disabled={loading} />
            </div>
            <div className="f-field">
              <label htmlFor="s-phone2">Second number (optional)</label>
              <input id="s-phone2" type="tel" value={form.alternatePhone} onChange={set("alternatePhone")} maxLength={30} disabled={loading} />
            </div>
            <div className="f-field">
              <label htmlFor="s-wa">WhatsApp number</label>
              <input id="s-wa" type="tel" value={form.whatsapp} onChange={set("whatsapp")} maxLength={30} disabled={loading} />
              <small className="f-hint">Khaali chhodein to Mobile number hi WhatsApp ke liye use hoga.</small>
            </div>
            <div className="f-field">
              <label htmlFor="s-email">Email</label>
              <input id="s-email" type="email" value={form.email} onChange={set("email")} maxLength={150} disabled={loading} />
            </div>
            <div className="f-field">
              <label htmlFor="s-hours">Working hours</label>
              <input id="s-hours" value={form.workingHours} onChange={set("workingHours")} maxLength={150} disabled={loading} placeholder="Mon – Sat, 10:00 AM – 6:00 PM" />
            </div>
          </div>

          <h2 className="settings-h">Registrations (optional)</h2>
          <div className="f-grid">
            <div className="f-field">
              <label htmlFor="s-gst">GST number</label>
              <input id="s-gst" value={form.gstNumber} onChange={set("gstNumber")} maxLength={50} disabled={loading} />
            </div>
            <div className="f-field">
              <label htmlFor="s-iec">IEC number</label>
              <input id="s-iec" value={form.iecNumber} onChange={set("iecNumber")} maxLength={50} disabled={loading} />
            </div>
          </div>
        </form>

        <aside className="list-card settings-preview" aria-label="Website preview">
          <p className="eyebrow">Website par aise dikhega</p>
          <h3>{form.companyName || "Company name"}</h3>
          {form.tagline && <p className="cell-muted">{form.tagline}</p>}
          {form.address && <p className="settings-addr">{form.address}</p>}
          {form.phone && (
            <p className="settings-line"><PhoneIcon width={15} height={15} /> {form.phone}{form.alternatePhone ? `, ${form.alternatePhone}` : ""}</p>
          )}
          {form.email && (
            <p className="settings-line"><MailIcon width={15} height={15} /> {form.email}</p>
          )}
          {form.workingHours && <p className="cell-muted">{form.workingHours}</p>}
          <div className="settings-links">
            {phoneDigits && (
              <a className="btn btn--ghost btn--sm" href={`https://wa.me/${phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits}`} target="_blank" rel="noreferrer">WhatsApp test</a>
            )}
            {form.mapUrl && (
              <a className="btn btn--ghost btn--sm" href={form.mapUrl} target="_blank" rel="noreferrer">Map kholein</a>
            )}
          </div>
          {dirty && <p className="settings-dirty">Unsaved changes — Save dabana na bhoolein.</p>}
        </aside>
      </div>
    </div>
  );
}
