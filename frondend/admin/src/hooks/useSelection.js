import { useCallback, useMemo, useState } from "react";

/**
 * Bulk actions ke liye row selection.
 * `availableIds` = abhi list mein maujood ids; delete / filter ke baad jo ids
 * list mein nahi rahe woh apne aap selection se hat jaate hain.
 */
export default function useSelection(availableIds) {
  const [selected, setSelected] = useState(() => new Set());

  const validSelected = useMemo(() => {
    const available = new Set(availableIds);
    return new Set([...selected].filter((id) => available.has(id)));
  }, [selected, availableIds]);

  const toggle = useCallback((id) => {
    setSelected((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const setMany = useCallback((ids, checked) => {
    setSelected((previous) => {
      const next = new Set(previous);
      for (const id of ids) {
        if (checked) next.add(id);
        else next.delete(id);
      }
      return next;
    });
  }, []);

  const clear = useCallback(() => setSelected(new Set()), []);

  return {
    selected: validSelected,
    count: validSelected.size,
    isSelected: (id) => validSelected.has(id),
    toggle,
    setMany,
    clear,
  };
}
