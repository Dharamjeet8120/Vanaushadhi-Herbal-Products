import { useCallback, useEffect, useState } from "react";
import { getImageUrl } from "../utils/imageUrl";

// Main image + thumbnails. Click par full-screen zoom (lightbox), arrow keys se aage/peeche.
export default function ProductGallery({ images, alt }) {
  const list = images.map(getImageUrl).filter(Boolean);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const current = Math.min(index, Math.max(0, list.length - 1));

  const go = useCallback(
    (delta) => setIndex((i) => (i + delta + list.length) % list.length),
    [list.length]
  );

  useEffect(() => {
    if (!zoom) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setZoom(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [zoom, go]);

  if (list.length === 0) {
    return (
      <div className="pic">
        <div className="noimg" style={{ minHeight: 300 }}>Image coming soon</div>
      </div>
    );
  }

  return (
    <div className="pgal">
      <button type="button" className="pgal-main" onClick={() => setZoom(true)} aria-label="Zoom image">
        <img src={list[current]} alt={alt} />
        <span className="pgal-zoom">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5M11 8v6M8 11h6" />
          </svg>
          Click to zoom
        </span>
        {list.length > 1 && <span className="pgal-count">{current + 1} / {list.length}</span>}
      </button>

      {list.length > 1 && (
        <div className="pgal-thumbs" role="tablist" aria-label="Product photos">
          {list.map((src, i) => (
            <button
              type="button"
              key={src}
              role="tab"
              aria-selected={i === current}
              className={i === current ? "on" : ""}
              onClick={() => setIndex(i)}
            >
              <img src={src} alt={`${alt} – photo ${i + 1}`} loading="lazy" />
            </button>
          ))}
        </div>
      )}

      {zoom && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={() => setZoom(false)}>
          <button type="button" className="lb-close" aria-label="Close" onClick={() => setZoom(false)}>×</button>
          {list.length > 1 && (
            <>
              <button type="button" className="lb-nav lb-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
              <button type="button" className="lb-nav lb-next" aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
            </>
          )}
          <img src={list[current]} alt={alt} onClick={(e) => e.stopPropagation()} />
          {list.length > 1 && <p className="lb-count">{current + 1} / {list.length}</p>}
        </div>
      )}
    </div>
  );
}
