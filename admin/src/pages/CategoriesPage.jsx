import { useState } from "react";
import { Link } from "react-router-dom";

import EmptyState from "../components/common/EmptyState";
import {
  ChevronDownIcon,
  EditIcon,
  PlusIcon,
  RefreshIcon,
  TagIcon,
  TrashIcon,
} from "../components/common/Icons";
import Modal from "../components/common/Modal";
import { useConfirm, useToast } from "../components/feedback/context";
import { ROUTES } from "../config/constants";
import useCategories from "../hooks/useCategories";
import {
  createCategory,
  deleteCategory,
  reorderCategories,
  updateCategory,
} from "../services/categoryService";
import { getApiError } from "../utils/apiError";
import { slugify } from "../utils/slug";
import "../styles/list-tools.css";
import "../styles/products.css";

const EMPTY = { name: "", slug: "", description: "", active: true };

function CategoryForm({ initial, saving, onSubmit, onClose }) {
  const [form, setForm] = useState(initial);
  const set = (key) => (event) =>
    setForm((f) => ({ ...f, [key]: event.target.type === "checkbox" ? event.target.checked : event.target.value }));

  return (
    <Modal
      title={initial.id ? "Edit category" : "New category"}
      subtitle={initial.id ? "Naam badalne par us category ke saare products bhi apne aap update ho jaate hain." : "Website ke Products menu mein naya group."}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn--ghost" onClick={onClose} disabled={saving}>Cancel</button>
          <button type="submit" form="category-form" className="btn btn--primary" disabled={saving}>
            {saving ? "Saving…" : initial.id ? "Save changes" : "Create category"}
          </button>
        </>
      }
    >
      <form
        id="category-form"
        className="p-form modal-form"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit(form);
        }}
      >
        <div className="f-field">
          <label htmlFor="cat-name">Name <span className="f-req">*</span></label>
          <input id="cat-name" value={form.name} onChange={set("name")} maxLength={255} required autoFocus placeholder="Herbal Powders & Extracts" />
        </div>
        <div className="f-field">
          <label htmlFor="cat-slug">URL slug</label>
          <div className="f-prefix">
            <span>/products?category=</span>
            <input id="cat-slug" value={form.slug || ""} onChange={set("slug")} maxLength={255} placeholder={slugify(form.name) || "herbal-powders"} />
          </div>
          <small className="f-hint">Khaali chhodein to naam se ban jayega.</small>
        </div>
        <div className="f-field">
          <label htmlFor="cat-desc">Description</label>
          <textarea id="cat-desc" rows={3} value={form.description || ""} onChange={set("description")} maxLength={500} placeholder="Products page par category ke upar dikhne wali 1–2 line." />
        </div>
        <label className="switch">
          <input type="checkbox" checked={form.active} onChange={set("active")} />
          <span className="switch-track" />
          <span>
            <strong>{form.active ? "Active" : "Hidden"}</strong>
            <small className="f-hint" style={{ display: "block" }}>
              {form.active ? "Website menu mein dikhegi" : "Website menu se chhupi rahegi"}
            </small>
          </span>
        </label>
      </form>
    </Modal>
  );
}

function DeleteWithMove({ category, others, busy, onConfirm, onClose }) {
  const [moveTo, setMoveTo] = useState(others[0]?.name || "");
  return (
    <Modal
      title={`Delete "${category.name}"?`}
      subtitle={`Is category mein ${category.productCount} product(s) hain. Delete se pehle unhe doosri category mein move karna hoga.`}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn--ghost" onClick={onClose} disabled={busy}>Cancel</button>
          <button type="button" className="btn btn--danger" disabled={busy || !moveTo} onClick={() => onConfirm(moveTo)}>
            {busy ? "Deleting…" : "Move products & delete"}
          </button>
        </>
      }
    >
      {others.length === 0 ? (
        <p className="cell-muted" style={{ margin: 0 }}>Pehle ek aur category banayein, phir products move karke delete karein.</p>
      ) : (
        <div className="p-form">
          <div className="f-field">
            <label htmlFor="move-to">Products ko move karein</label>
            <select id="move-to" value={moveTo} onChange={(e) => setMoveTo(e.target.value)}>
              {others.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>
      )}
    </Modal>
  );
}

export default function CategoriesPage() {
  const toast = useToast();
  const confirm = useConfirm();
  const { categories, loading, error, reload } = useCategories();

  const [editing, setEditing] = useState(null); // category object ya EMPTY
  const [deleting, setDeleting] = useState(null);
  const [saving, setSaving] = useState(false);
  const [order, setOrder] = useState(null); // drag/arrow ke baad local order

  const list = order
    ? order.map((id) => categories.find((c) => c.id === id)).filter(Boolean)
    : categories;

  async function handleSave(form) {
    if (!form.name.trim()) {
      toast.error("Category ka naam zaroori hai.");
      return;
    }
    setSaving(true);
    try {
      const body = {
        name: form.name.trim(),
        slug: form.slug?.trim() || null,
        description: form.description?.trim() || null,
        active: form.active,
      };
      if (form.id) {
        await updateCategory(form.id, body);
        toast.success("Category update ho gayi.");
      } else {
        await createCategory(body);
        toast.success(`"${body.name}" category ban gayi.`);
      }
      setEditing(null);
      setOrder(null);
      reload();
    } catch (err) {
      toast.error(getApiError(err, "Category save nahi hui."));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(category) {
    if (category.productCount > 0) {
      setDeleting(category);
      return;
    }
    const ok = await confirm({
      title: `"${category.name}" delete karein?`,
      message: "Is category mein koi product nahi hai.",
      confirmLabel: "Delete",
      tone: "danger",
    });
    if (!ok) return;
    try {
      await deleteCategory(category.id);
      toast.success("Category delete ho gayi.");
      setOrder(null);
      reload();
    } catch (err) {
      toast.error(getApiError(err, "Category delete nahi hui."));
    }
  }

  async function handleMoveDelete(moveTo) {
    setSaving(true);
    try {
      await deleteCategory(deleting.id, moveTo);
      toast.success(`Products "${moveTo}" mein move ho gaye aur category delete ho gayi.`);
      setDeleting(null);
      setOrder(null);
      reload();
    } catch (err) {
      toast.error(getApiError(err, "Category delete nahi hui."));
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(category) {
    try {
      await updateCategory(category.id, {
        name: category.name,
        slug: category.slug,
        description: category.description,
        active: !category.active,
      });
      toast.success(category.active ? "Category website se hide ho gayi." : "Category website par dikh rahi hai.");
      reload();
    } catch (err) {
      toast.error(getApiError(err, "Status update nahi hua."));
    }
  }

  async function move(index, delta) {
    const ids = list.map((c) => c.id);
    const target = index + delta;
    if (target < 0 || target >= ids.length) return;
    [ids[index], ids[target]] = [ids[target], ids[index]];
    setOrder(ids);
    try {
      await reorderCategories(ids);
      reload();
    } catch (err) {
      setOrder(null);
      toast.error(getApiError(err, "Order save nahi hua."));
    }
  }

  const totalProducts = categories.reduce((sum, c) => sum + (c.productCount || 0), 0);

  return (
    <div>
      <header className="page-header">
        <div>
          <p className="eyebrow">Products</p>
          <h1>Categories</h1>
          <p className="page-subtitle">Website ke Products menu ke groups — naam, order aur visibility yahan se control karein.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn--ghost" onClick={reload} disabled={loading}>
            <RefreshIcon width={16} height={16} /> Refresh
          </button>
          <button type="button" className="btn btn--primary" onClick={() => setEditing(EMPTY)}>
            <PlusIcon width={16} height={16} /> New category
          </button>
        </div>
      </header>

      {error && (
        <div className="alert" role="alert">
          <p>{error} Backend update hua hai? (GET /api/categories/admin/all)</p>
          <button type="button" className="btn btn--ghost btn--sm" onClick={reload}>Try again</button>
        </div>
      )}

      <section className="list-card">
        <div className="results-meta">
          <span>
            <strong>{categories.length}</strong> categories · <strong>{totalProducts}</strong> products
          </span>
          <span className="cell-muted">Order: ↑ ↓ se badlein — website menu isi order mein dikhta hai.</span>
        </div>

        {!loading && categories.length === 0 && !error && (
          <EmptyState
            Icon={TagIcon}
            title="Abhi koi category nahi"
            text="Pehli category banayein."
            action={<button type="button" className="btn btn--primary" onClick={() => setEditing(EMPTY)}>New category</button>}
          />
        )}

        {(loading || list.length > 0) && (
          <div className="table-wrap">
            <table className="data-table cat-table">
              <thead>
                <tr>
                  <th style={{ width: 90 }}>Order</th>
                  <th>Category</th>
                  <th>Products</th>
                  <th>Status</th>
                  <th className="col-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading &&
                  Array.from({ length: 3 }, (_, i) => (
                    <tr key={i} className="skeleton-row">
                      <td colSpan={5}><span className="skeleton" style={{ width: `${50 + i * 15}%` }} /></td>
                    </tr>
                  ))}
                {!loading &&
                  list.map((c, index) => (
                    <tr key={c.id}>
                      <td>
                        <span className="order-btns">
                          <button type="button" className="icon-btn" onClick={() => move(index, -1)} disabled={index === 0} aria-label="Move up">
                            <ChevronDownIcon width={16} height={16} style={{ transform: "rotate(180deg)" }} />
                          </button>
                          <button type="button" className="icon-btn" onClick={() => move(index, 1)} disabled={index === list.length - 1} aria-label="Move down">
                            <ChevronDownIcon width={16} height={16} />
                          </button>
                        </span>
                      </td>
                      <td>
                        <span className="p-cell" style={{ minWidth: 220 }}>
                          <span className="stat-icon" style={{ width: 40, height: 40 }}><TagIcon width={18} height={18} /></span>
                          <span className="p-cell-text">
                            <strong>{c.name}</strong>
                            {c.description && <small style={{ fontSize: 12.5 }}>{c.description}</small>}
                            {c.slug && <small>/{c.slug}</small>}
                          </span>
                        </span>
                      </td>
                      <td>
                        <Link to={`${ROUTES.products}?cat=${encodeURIComponent(c.name)}`} className="cat-count">
                          <strong>{c.productCount}</strong> total
                          <span className="cell-muted"> · {c.activeProductCount} live</span>
                        </Link>
                      </td>
                      <td>
                        <button type="button" className="status-toggle" onClick={() => toggleActive(c)} title="Toggle">
                          <span className={`badge ${c.active ? "badge--green" : "badge--gray"}`}>{c.active ? "Active" : "Hidden"}</span>
                        </button>
                      </td>
                      <td className="col-actions">
                        <span className="row-actions">
                          <button type="button" className="icon-btn" onClick={() => setEditing({ ...c })} aria-label={`Edit ${c.name}`} title="Edit">
                            <EditIcon width={17} height={17} />
                          </button>
                          <button type="button" className="icon-btn icon-btn--danger" onClick={() => handleDelete(c)} aria-label={`Delete ${c.name}`} title="Delete">
                            <TrashIcon width={17} height={17} />
                          </button>
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {editing && (
        <CategoryForm initial={editing} saving={saving} onSubmit={handleSave} onClose={() => setEditing(null)} />
      )}

      {deleting && (
        <DeleteWithMove
          category={deleting}
          others={categories.filter((c) => c.id !== deleting.id)}
          busy={saving}
          onConfirm={handleMoveDelete}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
