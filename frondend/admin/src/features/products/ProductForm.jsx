import { useRef, useState } from "react";

import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  GlobeIcon,
  ImageIcon,
  PlusIcon,
  UploadIcon,
} from "../../components/common/Icons";
import { getImageUrl } from "../../utils/imageUrl";
import { IMAGE_RULES, PRODUCT_CATEGORIES } from "../../config/constants";
import { slugify } from "../../utils/slug";
import { completeness } from "./productFilters";

function Field({ id, label, hint, required, counter, children }) {
  return (
    <div className="f-field">
      <div className="f-label-row">
        <label htmlFor={id}>
          {label}
          {required && <span className="f-req"> *</span>}
        </label>
        {counter}
      </div>
      {children}
      {hint && <small className="f-hint">{hint}</small>}
    </div>
  );
}

function Counter({ value, max, ideal }) {
  const length = (value || "").length;
  const tone = ideal && length > ideal ? " over" : "";
  return (
    <span className={`f-counter${tone}`}>
      {length}/{ideal || max}
    </span>
  );
}

function Section({ id, step, title, text, children }) {
  return (
    <section className="f-section card" id={id}>
      <header className="f-section-head">
        <span className="f-step">{step}</span>
        <div>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </div>
      </header>
      <div className="f-section-body">{children}</div>
    </section>
  );
}

function ImageDrop({ previewUrl, hasExisting, removeImage, hasNewImage, onFile, onClearNew, onRemoveChange }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  function handleDrop(event) {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) onFile(file);
  }

  return (
    <div className="img-drop-wrap">
      <div
        className={`img-drop${dragging ? " dragging" : ""}${previewUrl ? " has-image" : ""}`}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
        aria-label="Product image upload karein"
      >
        {previewUrl ? (
          <img src={previewUrl} alt="Product preview" />
        ) : (
          <span className="img-drop-empty">
            <span className="img-drop-icon">
              <UploadIcon width={22} height={22} />
            </span>
            <strong>Click karein ya image yahan drop karein</strong>
            <small>JPG, PNG, WEBP ya GIF · max 5 MB</small>
          </span>
        )}
        {previewUrl && <span className="img-drop-overlay">Change image</span>}
      </div>

      <input
        ref={inputRef}
        id="product-image"
        type="file"
        hidden
        accept={IMAGE_RULES.allowedTypes.join(",")}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onFile(file);
          event.target.value = "";
        }}
      />

      <div className="img-drop-actions">
        {hasNewImage && (
          <button type="button" className="btn btn--ghost btn--sm" onClick={onClearNew}>
            <CloseIcon width={14} height={14} /> Undo new image
          </button>
        )}
        {hasExisting && !hasNewImage && (
          <label className="f-inline-check">
            <input
              type="checkbox"
              className="check"
              checked={removeImage}
              onChange={(event) => onRemoveChange(event.target.checked)}
            />
            Purani image hata dein
          </label>
        )}
      </div>
    </div>
  );
}

const MAX_GALLERY = 12;

function GalleryManager({ gallery, uploading, canMakeMain, onAdd, onRemove, onMove, onMakeMain }) {
  const inputRef = useRef(null);
  return (
    <div className="gallery">
      <div className="gallery-grid">
        {gallery.map((url, index) => (
          <figure key={url} className="gallery-item">
            <img src={getImageUrl(url)} alt={`Gallery ${index + 1}`} />
            <div className="gallery-tools">
              <button type="button" onClick={() => onMove(index, -1)} disabled={index === 0} aria-label="Move left" title="Left">
                <ChevronLeftIcon width={14} height={14} />
              </button>
              {canMakeMain && (
                <button type="button" onClick={() => onMakeMain(index)} title="Main image banayein" className="gallery-main-btn">
                  Main
                </button>
              )}
              <button type="button" onClick={() => onMove(index, 1)} disabled={index === gallery.length - 1} aria-label="Move right" title="Right">
                <ChevronRightIcon width={14} height={14} />
              </button>
              <button type="button" onClick={() => onRemove(index)} aria-label="Remove" title="Remove" className="gallery-del">
                <CloseIcon width={14} height={14} />
              </button>
            </div>
          </figure>
        ))}

        {gallery.length < MAX_GALLERY && (
          <button type="button" className="gallery-add" onClick={() => inputRef.current?.click()} disabled={uploading}>
            {uploading ? <span className="spinner" /> : <PlusIcon width={20} height={20} />}
            <span>{uploading ? "Uploading…" : "Add photos"}</span>
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        hidden
        multiple
        accept={IMAGE_RULES.allowedTypes.join(",")}
        onChange={(event) => {
          const files = [...(event.target.files || [])];
          if (files.length) onAdd(files.slice(0, MAX_GALLERY - gallery.length));
          event.target.value = "";
        }}
      />
      <small className="f-hint">
        {gallery.length}/{MAX_GALLERY} · Product page par main image ke saath gallery mein dikhengi.
      </small>
    </div>
  );
}

export default function ProductForm({
  form,
  isEditing,
  saving,
  previewUrl,
  hasNewImage,
  hasExistingImage,
  removeImage,
  onChange,
  onImageFile,
  onClearNewImage,
  onRemoveImageChange,
  onSubmit,
  onCancel,
  categoryNames = PRODUCT_CATEGORIES,
  gallery = [],
  galleryUploading = false,
  onGalleryAdd,
  onGalleryRemove,
  onGalleryMove,
  onGalleryMakeMain,
}) {
  // Purani category (list mein nahi) bhi edit ke time dikhti rahe.
  const categories =
    form.category && !categoryNames.includes(form.category)
      ? [form.category, ...categoryNames]
      : categoryNames;

  const slugPreview = form.slug.trim() || slugify(form.name) || "product-url";
  const { score, missing } = completeness({
    ...form,
    imageUrl: previewUrl ? "yes" : "",
  });

  const seoTitle = form.metaTitle.trim() || form.name.trim() || "Product title";
  const seoDesc =
    form.metaDescription.trim() ||
    form.shortDescription.trim() ||
    "Meta description add karein — Google search results mein yahi text dikhta hai.";

  return (
    <form onSubmit={onSubmit} className="p-form" noValidate={false}>
      <div className="p-form-main">
        <Section step="1" title="Basic information" text="Naam aur category — website menu inhi se banta hai.">
          <div className="f-grid">
            <Field id="product-name" label="Product name" required counter={<Counter value={form.name} max={255} />}>
              <input
                id="product-name"
                name="name"
                value={form.name}
                onChange={onChange}
                maxLength={255}
                required
                placeholder="Neem Powder"
                autoFocus={!isEditing}
              />
            </Field>

            <Field
              id="product-category"
              label="Category"
              required
              hint="Website ke Products menu mein product isi category ke neeche aata hai. Nayi category: Products → Categories."
            >
              <select id="product-category" name="category" value={form.category} onChange={onChange} required>
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </Field>

            <Field id="product-botanical" label="Botanical name">
              <input
                id="product-botanical"
                name="botanicalName"
                value={form.botanicalName}
                onChange={onChange}
                maxLength={255}
                placeholder="Azadirachta indica"
              />
            </Field>

            <Field id="product-part" label="Plant part used">
              <input
                id="product-part"
                name="plantPartUsed"
                value={form.plantPartUsed}
                onChange={onChange}
                maxLength={255}
                placeholder="Leaves"
              />
            </Field>
          </div>
        </Section>

        <Section step="2" title="Description & benefits" text="Product page par customer yahi padhta hai.">
          <Field
            id="product-short"
            label="Short description"
            hint="Product cards aur menu mein dikhne wali 1–2 line."
            counter={<Counter value={form.shortDescription} max={500} />}
          >
            <textarea
              id="product-short"
              name="shortDescription"
              value={form.shortDescription}
              onChange={onChange}
              maxLength={500}
              rows={2}
              placeholder="Natural neem leaf powder for herbal, cosmetic, skincare and haircare formulations."
            />
          </Field>

          <Field id="product-description" label="Full description" counter={<Counter value={form.description} max={6000} />}>
            <textarea
              id="product-description"
              name="description"
              value={form.description}
              onChange={onChange}
              maxLength={6000}
              rows={6}
              placeholder="Neem Powder is a natural botanical ingredient derived from the leaves of the neem tree (Azadirachta indica)..."
            />
          </Field>

          <div className="f-grid">
            <Field id="product-benefits" label="Key benefits" hint="Ek line mein ek benefit.">
              <textarea
                id="product-benefits"
                name="keyBenefits"
                value={form.keyBenefits}
                onChange={onChange}
                maxLength={3000}
                rows={5}
                placeholder={"Plant-based botanical ingredient\nSuitable for herbal skincare formulations\nCommonly used in hair and scalp care products"}
              />
            </Field>

            <Field id="product-applications" label="Applications" hint="Comma se alag karein.">
              <textarea
                id="product-applications"
                name="applications"
                value={form.applications}
                onChange={onChange}
                maxLength={1000}
                rows={5}
                placeholder="Face packs, hair masks, herbal soaps, skincare products"
              />
            </Field>
          </div>
        </Section>

        <Section step="3" title="Specifications" text="Product page ki specification table.">
          <div className="f-grid">
            <Field id="product-form-type" label="Product form">
              <input id="product-form-type" name="form" value={form.form} onChange={onChange} maxLength={255} placeholder="Fine Powder" />
            </Field>
            <Field id="product-appearance" label="Appearance">
              <input
                id="product-appearance"
                name="appearance"
                value={form.appearance}
                onChange={onChange}
                maxLength={255}
                placeholder="Green to Olive Green Powder"
              />
            </Field>
            <Field id="product-packaging" label="Packaging">
              <input
                id="product-packaging"
                name="packaging"
                value={form.packaging}
                onChange={onChange}
                maxLength={255}
                placeholder="Bulk and customized packaging available"
              />
            </Field>
            <Field id="product-storage" label="Storage instructions">
              <input
                id="product-storage"
                name="storageInstructions"
                value={form.storageInstructions}
                onChange={onChange}
                maxLength={500}
                placeholder="Store in a cool, dry place away from direct sunlight."
              />
            </Field>
          </div>
        </Section>

        <Section step="4" title="SEO" text="Google search mein product kaise dikhega.">
          <div className="seo-preview" aria-label="Google preview">
            <span className="seo-url">
              <GlobeIcon width={14} height={14} /> rsvediq.com › products › {slugPreview}
            </span>
            <strong className="seo-title">{seoTitle}</strong>
            <p className="seo-desc">{seoDesc}</p>
          </div>

          <Field
            id="product-meta-title"
            label="Meta title"
            hint="Best: 50–60 characters."
            counter={<Counter value={form.metaTitle} max={255} ideal={60} />}
          >
            <input
              id="product-meta-title"
              name="metaTitle"
              value={form.metaTitle}
              onChange={onChange}
              maxLength={255}
              placeholder="Neem Powder | Natural Neem Leaf Powder – RS Vediq International"
            />
          </Field>

          <Field
            id="product-meta-desc"
            label="Meta description"
            hint="Best: 120–160 characters."
            counter={<Counter value={form.metaDescription} max={500} ideal={160} />}
          >
            <textarea
              id="product-meta-desc"
              name="metaDescription"
              value={form.metaDescription}
              onChange={onChange}
              maxLength={500}
              rows={3}
              placeholder="Neem Powder sourced from neem leaves for herbal, skincare, haircare and cosmetic formulations."
            />
          </Field>

          <Field id="product-slug" label="URL slug" hint="Khaali chhodein to product ke naam se apne aap ban jayega.">
            <div className="f-prefix">
              <span>/products/</span>
              <input
                id="product-slug"
                name="slug"
                value={form.slug}
                onChange={onChange}
                maxLength={255}
                placeholder={slugify(form.name) || "neem-powder"}
              />
            </div>
          </Field>
        </Section>

        <Section id="herb-guide" step="5" title="Herb Guide" text="Website ke Resources → Herb Guide page par yeh product kaise dikhe.">
          <label className="switch">
            <input type="checkbox" name="showInHerbGuide" checked={form.showInHerbGuide} onChange={onChange} />
            <span className="switch-track" />
            <span>
              <strong>{form.showInHerbGuide ? "Herb Guide mein dikh raha hai" : "Herb Guide mein nahi hai"}</strong>
              <small className="f-hint" style={{ display: "block" }}>
                Guide card mein botanical name, plant part, applications aur photo isi product se aate hain.
              </small>
            </span>
          </label>

          {form.showInHerbGuide && (
            <>
              <div className="f-grid">
                <Field id="herb-name" label="Herb name" hint={`Khaali = product name ("${form.name || "Product"}")`}>
                  <input id="herb-name" name="herbName" value={form.herbName} onChange={onChange} maxLength={255} placeholder="Henna" />
                </Field>
                <Field id="herb-color" label="Powder colour">
                  <input id="herb-color" name="herbColor" value={form.herbColor} onChange={onChange} maxLength={255} placeholder="Green to khaki green" />
                </Field>
              </div>
              <Field
                id="herb-note"
                label="Guide description"
                hint="Herb ke baare mein 2–3 line (history, kya khaas hai). Khaali = short description."
                counter={<Counter value={form.herbNote} max={2000} />}
              >
                <textarea
                  id="herb-note"
                  name="herbNote"
                  value={form.herbNote}
                  onChange={onChange}
                  maxLength={2000}
                  rows={4}
                  placeholder="Henna leaves contain lawsone, a natural pigment… used for centuries for hair colour and body art."
                />
              </Field>
              {!form.botanicalName.trim() || !form.applications.trim() || !form.plantPartUsed.trim() ? (
                <p className="f-tip">
                  Tip: guide card achha dikhe isliye upar <b>Botanical name</b>, <b>Plant part used</b> aur <b>Applications</b> bhi bharein.
                </p>
              ) : null}
            </>
          )}
        </Section>
      </div>

      <aside className="p-form-side">
        <section className="card side-card">
          <h3>Publish</h3>
          <label className="switch">
            <input type="checkbox" name="active" checked={form.active} onChange={onChange} />
            <span className="switch-track" />
            <span>
              <strong>{form.active ? "Active" : "Inactive"}</strong>
              <small className="f-hint" style={{ display: "block", marginTop: 0 }}>
                {form.active ? "Website par dikhega" : "Website par hidden rahega"}
              </small>
            </span>
          </label>

          <div className="side-actions">
            <button type="submit" className="btn btn--primary" disabled={saving} data-intent="save">
              {saving ? "Saving…" : isEditing ? "Update product" : "Save product"}
            </button>
            {!isEditing && (
              <button type="submit" className="btn btn--ghost" disabled={saving} data-intent="another">
                Save & add another
              </button>
            )}
            <button type="button" className="btn btn--ghost" onClick={onCancel} disabled={saving}>
              Cancel
            </button>
          </div>
        </section>

        <section className="card side-card">
          <h3>
            <ImageIcon width={17} height={17} /> Product image
          </h3>
          <ImageDrop
            previewUrl={previewUrl}
            hasExisting={hasExistingImage}
            removeImage={removeImage}
            hasNewImage={hasNewImage}
            onFile={onImageFile}
            onClearNew={onClearNewImage}
            onRemoveChange={onRemoveImageChange}
          />
        </section>

        <section className="card side-card">
          <h3>
            <ImageIcon width={17} height={17} /> Gallery <small className="cell-muted" style={{ fontWeight: 600 }}>(optional)</small>
          </h3>
          <GalleryManager
            gallery={gallery}
            uploading={galleryUploading}
            canMakeMain={!hasNewImage}
            onAdd={onGalleryAdd}
            onRemove={onGalleryRemove}
            onMove={onGalleryMove}
            onMakeMain={onGalleryMakeMain}
          />
        </section>

        <section className="card side-card">
          <div className="side-score-head">
            <h3>Details completeness</h3>
            <strong className={score === 100 ? "good" : ""}>{score}%</strong>
          </div>
          <span className="score-track score-track--lg">
            <span style={{ width: `${score}%` }} />
          </span>
          <ul className="checklist">
            {["Image", "Category", "Botanical name", "Short description", "Full description", "Key benefits", "Applications", "Meta title", "Meta description"].map(
              (item) => {
                const done = !missing.includes(item);
                return (
                  <li key={item} className={done ? "done" : ""}>
                    <span>{done ? <CheckIcon width={12} height={12} /> : null}</span>
                    {item}
                  </li>
                );
              }
            )}
          </ul>
        </section>
      </aside>
    </form>
  );
}
