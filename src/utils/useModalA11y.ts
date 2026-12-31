import { useEffect, useRef, type RefObject } from "react";

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(",");

interface UseModalA11yOptions {
  containerRef: RefObject<HTMLElement | null>;
  onClose: () => void;
  onKeyDownExtra?: (event: KeyboardEvent) => void;
  enabled?: boolean;
}

export function useModalA11y({
  containerRef,
  onClose,
  onKeyDownExtra,
  enabled = true,
}: UseModalA11yOptions) {
  const onCloseRef = useRef(onClose);
  const onKeyDownExtraRef = useRef(onKeyDownExtra);
  onCloseRef.current = onClose;
  onKeyDownExtraRef.current = onKeyDownExtra;

  useEffect(() => {
    if (!enabled) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const container = containerRef.current;
    if (container) {
      const firstFocusable = container.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      (firstFocusable ?? container).focus({ preventScroll: true });
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key === "Tab" && containerRef.current) {
        const focusable = Array.from(
          containerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.getClientRects().length > 0);

        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !containerRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !containerRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
        return;
      }

      onKeyDownExtraRef.current?.(event);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [containerRef, enabled]);
}
