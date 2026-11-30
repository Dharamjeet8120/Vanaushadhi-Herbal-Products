import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

/**
 * Filters / sort / page ko URL ke query string mein rakhta hai.
 * Fayda: refresh ya link share karne par bhi same filters khulte hain,
 * aur browser Back button pichhle filter par le jaata hai.
 *
 * @param defaults  { key: defaultValue } — module level par define karein
 * Returns [values, update(patch), reset()]
 *
 * update() kisi bhi filter ke badalne par page apne aap 1 par aa jaata hai
 * (jab tak patch mein khud "page" na ho).
 */
export default function useQueryState(defaults) {
  const [params, setParams] = useSearchParams();

  const values = useMemo(() => {
    const result = {};
    for (const [key, fallback] of Object.entries(defaults)) {
      result[key] = params.get(key) ?? fallback;
    }
    return result;
  }, [params, defaults]);

  const update = useCallback(
    (patch) => {
      setParams(
        (previous) => {
          const next = new URLSearchParams(previous);

          for (const [key, value] of Object.entries(patch)) {
            const isDefault =
              value === "" ||
              value === null ||
              value === undefined ||
              String(value) === String(defaults[key]);

            if (isDefault) next.delete(key);
            else next.set(key, String(value));
          }

          if (!("page" in patch)) next.delete("page");
          return next;
        },
        { replace: true }
      );
    },
    [setParams, defaults]
  );

  const reset = useCallback(
    (keep = []) => {
      setParams(
        (previous) => {
          const next = new URLSearchParams();
          for (const key of keep) {
            if (previous.has(key)) next.set(key, previous.get(key));
          }
          return next;
        },
        { replace: true }
      );
    },
    [setParams]
  );

  return [values, update, reset];
}

// "a|b|c" <-> ["a","b","c"] (multi-select filters ke liye).
// "|" isliye kyunki category names mein "," aa sakta hai.
export function parseList(value) {
  return value ? value.split("|").filter(Boolean) : [];
}

export function joinList(list) {
  return list.join("|");
}
