// Google Maps ke kisi bhi link se website par dikhane layak map (iframe src) banata hai.
// Chalne wale link:
//   https://www.google.com/maps/embed?pb=...                  (Share → Embed a map)
//   <iframe src="https://www.google.com/maps/embed?..."> ...  (poora HTML bhi chalega)
//   https://www.google.com/maps/place/Office+Name/@28.47,77.50,17z/...   (browser ka address bar)
//   https://www.google.com/maps/@28.47,77.50,17z
//   https://www.google.com/maps?q=28.47,77.50  /  ?q=Office+Name
// Short link (maps.app.goo.gl/...) se jagah pata nahi chalti — tab address se map banta hai.

const GOOGLE_MAPS = /^https:\/\/(www\.)?(google\.(com|co\.in)\/maps|maps\.google\.(com|co\.in))/i;

export function extractSrc(raw) {
  const v = String(raw || "").trim();
  const m = v.match(/src=["']([^"']+)["']/i);
  return (m ? m[1] : v).replace(/&amp;/g, "&");
}

const byQuery = (q, zoom = 16) => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=${zoom}&output=embed`;

/** Ek Google Maps link se embed src. Na ban sake to "". */
export function embedFromUrl(raw) {
  const url = extractSrc(raw);
  if (!GOOGLE_MAPS.test(url)) return "";
  if (/\/maps\/embed/i.test(url) || /[?&]output=embed/i.test(url)) return url;

  // pin ki exact jagah: !3dLAT!4dLNG (place link) ya @LAT,LNG (map view)
  const pin = url.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);
  if (pin) return byQuery(`${pin[1]},${pin[2]}`, 17);

  const place = url.match(/\/maps\/place\/([^/@?]+)/i);
  if (place) {
    const name = decodeURIComponent(place[1].replace(/\+/g, " "));
    const at = url.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
    return byQuery(at ? `${name} @${at[1]},${at[2]}` : name, 17);
  }

  const at = url.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?),(\d+(?:\.\d+)?)z/);
  if (at) return byQuery(`${at[1]},${at[2]}`, Math.round(Number(at[3])) || 16);

  try {
    const q = new URL(url).searchParams.get("q") || new URL(url).searchParams.get("query");
    if (q) return byQuery(q);
  } catch {
    /* not a full URL */
  }
  return "";
}

/** Map ka src: pehle embed box, phir Map URL, aakhir mein address. */
export function resolveMapEmbed({ mapEmbedUrl, mapUrl, address }) {
  return (
    embedFromUrl(mapEmbedUrl) ||
    embedFromUrl(mapUrl) ||
    (String(address || "").trim() ? byQuery(String(address).trim()) : "")
  );
}

/** Map URL short link hai (jagah nahi nikal sakti)? */
export const isShortMapLink = (raw) => /^(https?:\/\/)?(maps\.app\.goo\.gl|goo\.gl\/maps)\//i.test(String(raw || "").trim());
