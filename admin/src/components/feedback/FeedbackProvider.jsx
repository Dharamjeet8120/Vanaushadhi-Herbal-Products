import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { AlertIcon, CheckIcon, CloseIcon, TrashIcon } from "../common/Icons";
import { FeedbackContext } from "./context";
import "../../styles/feedback.css";

let nextToastId = 1;

function ConfirmDialog({ request, onClose }) {
  const confirmRef = useRef(null);

  useEffect(() => {
    confirmRef.current?.focus();

    function onKey(event) {
      if (event.key === "Escape") onClose(false);
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const danger = request.tone === "danger";

  return (
    <div className="modal-backdrop" onMouseDown={() => onClose(false)}>
      <div
        className="confirm-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <span className={`confirm-icon${danger ? " confirm-icon--danger" : ""}`}>
          {danger ? <TrashIcon width={22} height={22} /> : <AlertIcon width={22} height={22} />}
        </span>
        <h2 id="confirm-title">{request.title || "Are you sure?"}</h2>
        {request.message && <p>{request.message}</p>}

        <div className="confirm-actions">
          <button type="button" className="btn btn--ghost" onClick={() => onClose(false)}>
            {request.cancelLabel || "Cancel"}
          </button>
          <button
            ref={confirmRef}
            type="button"
            className={`btn ${danger ? "btn--danger" : "btn--primary"}`}
            onClick={() => onClose(true)}
          >
            {request.confirmLabel || "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function FeedbackProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [confirmRequest, setConfirmRequest] = useState(null);

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  const push = useCallback(
    (type, message) => {
      const id = nextToastId++;
      setToasts((list) => [...list.slice(-3), { id, type, message }]);
      setTimeout(() => dismiss(id), type === "error" ? 6500 : 3800);
    },
    [dismiss]
  );

  const toast = useMemo(
    () => ({
      success: (message) => push("success", message),
      error: (message) => push("error", message),
      info: (message) => push("info", message),
    }),
    [push]
  );

  const confirm = useCallback(
    (options) =>
      new Promise((resolve) => {
        setConfirmRequest({ ...options, resolve });
      }),
    []
  );

  const closeConfirm = useCallback(
    (result) => {
      confirmRequest?.resolve(result);
      setConfirmRequest(null);
    },
    [confirmRequest]
  );

  const value = useMemo(() => ({ toast, confirm }), [toast, confirm]);

  return (
    <FeedbackContext.Provider value={value}>
      {children}

      <div className="toast-stack" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast--${t.type}`} role="status">
            <span className="toast-icon">
              {t.type === "success" ? (
                <CheckIcon width={16} height={16} />
              ) : (
                <AlertIcon width={16} height={16} />
              )}
            </span>
            <p>{t.message}</p>
            <button type="button" aria-label="Dismiss" onClick={() => dismiss(t.id)}>
              <CloseIcon width={14} height={14} />
            </button>
          </div>
        ))}
      </div>

      {confirmRequest && (
        <ConfirmDialog request={confirmRequest} onClose={closeConfirm} />
      )}
    </FeedbackContext.Provider>
  );
}
