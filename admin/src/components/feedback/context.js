import { createContext, useContext } from "react";

export const FeedbackContext = createContext(null);

function useFeedback() {
  const value = useContext(FeedbackContext);
  if (!value) {
    throw new Error("FeedbackProvider ke andar hi use karein.");
  }
  return value;
}

/** toast.success("Saved"), toast.error("Failed"), toast.info("...") */
export function useToast() {
  return useFeedback().toast;
}

/**
 * const ok = await confirm({ title, message, confirmLabel, tone: "danger" })
 * window.confirm ka sundar version — Promise<boolean> return karta hai.
 */
export function useConfirm() {
  return useFeedback().confirm;
}
