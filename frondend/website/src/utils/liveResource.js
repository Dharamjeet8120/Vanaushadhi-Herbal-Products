// Backend se aane wala data (products, content, company details) ek jagah rakhta hai.
//
// - Render free server so jaata hai aur jaagne mein ~2 minute lagte hain. Us dauraan
//   fetcher `null` deta hai; tab ye har 8 second mein dobara try karta hai (lagbhag
//   4 minute tak) aur data aate hi page apne aap update ho jaata hai.
// - Visitor tab par wapas aaye (ya 60 second baad page dekhe) to naya data laata hai,
//   isliye admin ke changes bina hard refresh ke dikh jaate hain.

const RETRY_MS = 8000;
const MAX_RETRIES = 30;
const STALE_MS = 60000;

const resources = new Set();

function refreshStale() {
  resources.forEach((r) => r.refreshIfStale());
}

if (typeof window !== "undefined") {
  window.addEventListener("focus", refreshStale);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshStale();
  });
}

/**
 * @param fetcher  () => Promise<data | null>   (null = backend nahi mila)
 */
export function createLiveResource(fetcher) {
  let state = { data: null, live: false, loading: true, failed: false };
  let inflight = null;
  let timer = null;
  let retries = 0;
  let lastOk = 0;
  let started = false;
  const listeners = new Set();

  const emit = () => listeners.forEach((fn) => fn(state));

  function load() {
    if (inflight) return inflight;
    clearTimeout(timer);
    timer = null;
    inflight = Promise.resolve()
      .then(fetcher)
      .catch(() => null)
      .then((data) => {
        if (data != null) {
          state = { data, live: true, loading: false, failed: false };
          lastOk = Date.now();
          retries = 0;
        } else {
          state = { ...state, loading: false, failed: !state.live };
          if (retries < MAX_RETRIES) {
            retries += 1;
            timer = setTimeout(load, RETRY_MS);
          }
        }
        emit();
      })
      .finally(() => {
        inflight = null;
      });
    return inflight;
  }

  const resource = {
    get: () => state,
    load,
    subscribe(fn) {
      listeners.add(fn);
      if (!started) {
        started = true;
        load();
      } else {
        // Component baad mein mount hua: jo data pehle aa chuka hai woh de do
        queueMicrotask(() => listeners.has(fn) && fn(state));
      }
      return () => listeners.delete(fn);
    },
    refreshIfStale() {
      if (!started || inflight) return;
      if (Date.now() - lastOk > STALE_MS) {
        retries = 0;
        load();
      }
    },
    retry() {
      retries = 0;
      return load();
    },
  };
  resources.add(resource);
  return resource;
}
