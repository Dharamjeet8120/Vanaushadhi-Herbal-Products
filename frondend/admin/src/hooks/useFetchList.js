import { useCallback, useEffect, useState } from "react";

/**
 * Backend se list load karne ka reusable hook.
 *
 * @param fetcher         async function jo list return kare (stable reference)
 * @param getErrorMessage function jo error se user-friendly message banaye
 *                        (stable reference — module level par define karein)
 *
 * Returns: { data, loading, error, reload }
 */
export default function useFetchList(fetcher, getErrorMessage) {
  const [state, setState] = useState({ data: [], loading: true, error: "" });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    fetcher()
      .then((data) => {
        if (!ignore) setState({ data, loading: false, error: "" });
      })
      .catch((err) => {
        console.error("List load error:", err);

        if (!ignore) {
          setState((previous) => ({
            ...previous,
            loading: false,
            error: getErrorMessage(err),
          }));
        }
      });

    return () => {
      ignore = true;
    };
  }, [fetcher, getErrorMessage, reloadKey]);

  const reload = useCallback(() => {
    setState((previous) => ({ ...previous, loading: true, error: "" }));
    setReloadKey((key) => key + 1);
  }, []);

  return { ...state, reload };
}
