import { useCallback, useMemo, useState } from "react";

import EmptyState from "../components/common/EmptyState";
import Highlight from "../components/common/Highlight";
import {
  ChevronDownIcon,
  CloseIcon,
  EditIcon,
  EyeIcon,
  EyeOffIcon,
  PlusIcon,
  RefreshIcon,
  SearchIcon,
  TrashIcon,
} from "../components/common/Icons";
import Modal from "../components/common/Modal";
import { useConfirm, useToast } from "../components/feedback/context";
import useFetchList from "../hooks/useFetchList";
import {
  createContent,
  deleteContent,
  fetchContent,
  reorderContent,
  updateContent,
} from "../services/contentService";
import { getApiError } from "../utils/apiError";
import "../styles/list-tools.css";
import "../styles/products.css";

/**
 * FAQs aur Certifications dono isi page se manage hote hain.
 * config: { type, eyebrow, title, subtitle, singular, titleLabel, bodyLabel, groupLabel?, placeholders, Icon }
 */
function ItemForm({ config, initial, groups, saving, onSubmit, onClose }) {
  const [form, setForm] = useState(initial);
  const set = (key) => (event) =>
    setForm((f) => ({ ...f, [key]: event.target.type === "checkbox" ? event.target.checked : event.target.value }));

  return (
    <Modal
      title={initial.id ? `Edit ${config.singular}` : `New ${config.singular}`}
      onClose={onClose}
      width={620}
      footer={
        <>
          <button type="button" className="btn btn--ghost" onClick={onClose} disabled={saving}>Cancel</button>
          <button type="submit" form="content-form" className="btn btn--primary" disabled={saving}>
            {saving ? "Saving…" : initial.id ? "Save changes" : `Add ${config.singular}`}
          </button>
        </>
      }
    >
      <form
        id="content-form"
        className="p-form modal-form"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit(form);
        }}
      >
        {config.groupLabel && (
          <div className="f-field">
            <label htmlFor="c-group">{config.groupLabel}</label>
            <input id="c-group" list="c-groups" value={form.groupName || ""} onChange={set("groupName")} maxLength={255} placeholder={config.placeholders.group} />
            <datalist id="c-groups">
              {groups.map((g) => <option key={g} value={g} />)}
            </datalist>
            <small className="f-hint">Purana group chunein ya naya naam likhein — website par isi heading ke neeche dikhega.</small>
          </div>
        )}
        <div className="f-field">
          <label htmlFor="c-title">{config.titleLabel} <span className="f-req">*</span></label>
          <input id="c-title" value={form.title} onChange={set("title")} maxLength={500} required autoFocus placeholder={config.placeholders.title} />
        </div>
        <div className="f-field">
          <label htmlFor="c-body">{config.bodyLabel}</label>
          <textarea id="c-body" rows={config.groupLabel ? 6 : 3} value={form.body || ""} onChange={set("body")} maxLength={5000} placeholder={config.placeholders.body} />
        </div>
        <label className="switch">
          <input type="checkbox" checked={form.active} onChange={set("active")} />
          <span className="switch-track" />
          <span>
            <strong>{form.active ? "Website par dikhega" : "Hidden (draft)"}</strong>
          </span>
        </label>
      </form>
    </Modal>
  );
}

export default function ContentManagerPage({ config }) {
  const toast = useToast();
  const confirm = useConfirm();

  const fetcher = useCallback(() => fetchContent(config.type), [config.type]);
  const errorMessage = useCallback(
    (err) => getApiError(err, `${config.title} load nahi hue. Backend ka naya version chal raha hai? (GET /api/content/admin/all)`),
    [config.title]
  );
  const { data: items, loading, error, reload } = useFetchList(fetcher, errorMessage);

  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [q, setQ] = useState("");
  const [group, setGroup] = useState("");

  const groups = useMemo(
    () => [...new Set(items.map((i) => i.groupName).filter(Boolean))],
    [items]
  );

  const term = q.trim().toLowerCase();
  const visible = items.filter(
    (i) =>
      (!group || i.groupName === group) &&
      (!term || `${i.title} ${i.body || ""} ${i.groupName || ""}`.toLowerCase().includes(term))
  );
  const canReorder = !term && !group;

  const emptyItem = { title: "", body: "", groupName: group || groups[0] || "", active: true };

  async function handleSave(form) {
    if (!form.title.trim()) {
      toast.error(`${config.titleLabel} zaroori hai.`);
      return;
    }
    setSaving(true);
    const body = {
      type: config.type,
      title: form.title.trim(),
      body: form.body?.trim() || null,
      groupName: config.groupLabel ? form.groupName?.trim() || null : null,
      active: form.active,
      sortOrder: form.id ? form.sortOrder : undefined,
    };
    try {
      if (form.id) await updateContent(form.id, body);
      else await createContent(body);
      toast.success(form.id ? "Save ho gaya." : `${config.singular} add ho gaya.`);
      setEditing(null);
      reload();
    } catch (err) {
      toast.error(getApiError(err, "Save nahi hua."));
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(item) {
    try {
      await updateContent(item.id, { ...item, active: !item.active });
      toast.success(item.active ? "Website se hide ho gaya." : "Website par dikh raha hai.");
      reload();
    } catch (err) {
      toast.error(getApiError(err, "Update nahi hua."));
    }
  }

  async function handleDelete(item) {
    const ok = await confirm({
      title: `Delete karein?`,
      message: `"${item.title}" hamesha ke liye delete ho jayega.`,
      confirmLabel: "Delete",
      tone: "danger",
    });
    if (!ok) return;
    try {
      await deleteContent(item.id);
      toast.success("Delete ho gaya.");
      reload();
    } catch (err) {
      toast.error(getApiError(err, "Delete nahi hua."));
    }
  }

  async function move(index, delta) {
    const ids = items.map((i) => i.id);
    const target = index + delta;
    if (target < 0 || target >= ids.length) return;
    [ids[index], ids[target]] = [ids[target], ids[index]];
    try {
      await reorderContent(ids);
      reload();
    } catch (err) {
      toast.error(getApiError(err, "Order save nahi hua."));
    }
  }

  const Icon = config.Icon;

  return (
    <div>
      <header className="page-header">
        <div>
          <p className="eyebrow">{config.eyebrow}</p>
          <h1>{config.title}</h1>
          <p className="page-subtitle">{config.subtitle}</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn--ghost" onClick={reload} disabled={loading}>
            <RefreshIcon width={16} height={16} /> Refresh
          </button>
          <button type="button" className="btn btn--primary" onClick={() => setEditing(emptyItem)}>
            <PlusIcon width={16} height={16} /> Add {config.singular}
          </button>
        </div>
      </header>

      {error && (
        <div className="alert" role="alert">
          <p>{error}</p>
          <button type="button" className="btn btn--ghost btn--sm" onClick={reload}>Try again</button>
        </div>
      )}

      <section className="list-card">
        <div className="toolbar">
          <label className="search-box">
            <SearchIcon width={18} height={18} />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${config.title.toLowerCase()}…`} />
            {q && (
              <button type="button" className="search-clear" aria-label="Clear" onClick={() => setQ("")}>
                <CloseIcon width={12} height={12} />
              </button>
            )}
          </label>
          {groups.length > 0 && (
            <select className="toolbar-select" value={group} onChange={(e) => setGroup(e.target.value)} aria-label="Group">
              <option value="">All groups</option>
              {groups.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          )}
        </div>

        <div className="results-meta">
          <span>
            <strong>{visible.length}</strong> of <strong>{items.length}</strong> · <strong>{items.filter((i) => i.active).length}</strong> live on website
          </span>
          {!canReorder && <span className="cell-muted">Order badalne ke liye search / group filter hatayein.</span>}
        </div>

        {!loading && items.length === 0 && !error && (
          <EmptyState
            Icon={Icon}
            title={`Abhi koi ${config.singular.toLowerCase()} nahi`}
            text={config.emptyText}
            action={<button type="button" className="btn btn--primary" onClick={() => setEditing(emptyItem)}>Add {config.singular}</button>}
          />
        )}

        {loading && (
          <div style={{ padding: 20 }}>
            <span className="skeleton" style={{ width: "70%", marginBottom: 12 }} />
            <span className="skeleton" style={{ width: "50%" }} />
          </div>
        )}

        {!loading && visible.length > 0 && (
          <ul className="content-list">
            {visible.map((item) => {
              const index = items.indexOf(item);
              return (
                <li key={item.id} className={item.active ? "" : "is-hidden"}>
                  {canReorder && (
                    <span className="order-btns content-order">
                      <button type="button" className="icon-btn" onClick={() => move(index, -1)} disabled={index === 0} aria-label="Move up">
                        <ChevronDownIcon width={16} height={16} style={{ transform: "rotate(180deg)" }} />
                      </button>
                      <button type="button" className="icon-btn" onClick={() => move(index, 1)} disabled={index === items.length - 1} aria-label="Move down">
                        <ChevronDownIcon width={16} height={16} />
                      </button>
                    </span>
                  )}
                  <div className="content-main">
                    <div className="content-meta">
                      {item.groupName && <span className="badge badge--plain badge--blue">{item.groupName}</span>}
                      {!item.active && <span className="badge badge--gray">Hidden</span>}
                    </div>
                    <strong><Highlight text={item.title} term={q} /></strong>
                    {item.body && <p><Highlight text={item.body} term={q} /></p>}
                  </div>
                  <span className="row-actions">
                    <button type="button" className="icon-btn" onClick={() => toggleActive(item)} title={item.active ? "Hide" : "Show"} aria-label={item.active ? "Hide" : "Show"}>
                      {item.active ? <EyeOffIcon width={17} height={17} /> : <EyeIcon width={17} height={17} />}
                    </button>
                    <button type="button" className="icon-btn" onClick={() => setEditing({ ...item })} title="Edit" aria-label="Edit">
                      <EditIcon width={17} height={17} />
                    </button>
                    <button type="button" className="icon-btn icon-btn--danger" onClick={() => handleDelete(item)} title="Delete" aria-label="Delete">
                      <TrashIcon width={17} height={17} />
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {editing && (
        <ItemForm config={config} initial={editing} groups={groups} saving={saving} onSubmit={handleSave} onClose={() => setEditing(null)} />
      )}
    </div>
  );
}
