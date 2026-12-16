import { RefObject, useEffect } from "react";

/** Gap (ms) without wheel events that marks the end of one scroll gesture. */
const GESTURE_GAP_MS = 200;
/** Fallback unlock if the browser never fires `scrollend`. */
const ANIMATION_TIMEOUT_MS = 1000;
/** Pixel slack when comparing scroll positions. */
const EPSILON = 2;

interface IOptions {
  /** Off = the hook does nothing and the page scrolls natively. */
  enabled: boolean;
  /** Selector for the full-height sections, in document order. */
  sectionSelector: string;
  /** Below this viewport width the page scrolls natively. */
  minWidth: number;
}

/**
 * Section-by-section wheel scrolling that never traps content.
 *
 * - If the current section has more content in the scroll direction, the
 *   wheel scrolls it natively, stopping exactly at the section's edge.
 * - Once at the edge, the next gesture animates to the adjacent section.
 * - Trackpad momentum left over from a gesture is absorbed, so one flick
 *   never skips a section.
 *
 * Disabled on narrow screens and for prefers-reduced-motion users, where
 * the page scrolls natively.
 */
export const useSectionScroll = (
  containerRef: RefObject<HTMLElement | null>,
  { enabled, sectionSelector, minWidth }: IOptions,
) => {
  useEffect(() => {
    const container = containerRef.current;
    if (!enabled || !container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animating = false;
    let requireNewGesture = false;
    let lastWheelAt = 0;
    let unlockTimer: ReturnType<typeof setTimeout> | undefined;

    const sections = () =>
      Array.from(container.querySelectorAll<HTMLElement>(sectionSelector));

    // The section whose box contains the top edge of the viewport.
    const currentIndex = (list: HTMLElement[]) => {
      const top = container.scrollTop;
      let index = 0;
      list.forEach((section, i) => {
        if (section.offsetTop <= top + EPSILON) index = i;
      });
      return index;
    };

    const finishAnimation = () => {
      clearTimeout(unlockTimer);
      animating = false;
      requireNewGesture = true;
    };

    const animateTo = (top: number) => {
      animating = true;
      container.scrollTo({ top, behavior: "smooth" });
      unlockTimer = setTimeout(finishAnimation, ANIMATION_TIMEOUT_MS);
    };

    const onScrollEnd = () => {
      if (animating) finishAnimation();
    };

    const onWheel = (event: WheelEvent) => {
      if (window.innerWidth <= minWidth || reducedMotion.matches) return;
      if (event.ctrlKey || Math.abs(event.deltaY) < Math.abs(event.deltaX)) {
        return; // pinch-zoom or horizontal scroll
      }

      const now = performance.now();
      const sinceLast = now - lastWheelAt;
      lastWheelAt = now;

      if (animating) {
        event.preventDefault();
        return;
      }
      // Swallow the tail of the gesture that brought us to an edge.
      if (requireNewGesture) {
        if (sinceLast < GESTURE_GAP_MS) {
          event.preventDefault();
          return;
        }
        requireNewGesture = false;
      }

      const list = sections();
      if (list.length === 0) return;
      const index = currentIndex(list);
      const section = list[index];
      const viewport = container.clientHeight;
      const scrollTop = container.scrollTop;
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (event.deltaY > 0) {
        const remaining = sectionBottom - (scrollTop + viewport);
        if (remaining > EPSILON) {
          // More content below in this section: scroll it, but stop at its edge.
          if (event.deltaY >= remaining) {
            event.preventDefault();
            container.scrollTop = sectionBottom - viewport;
            requireNewGesture = true;
          }
          return;
        }
        const next = list[index + 1];
        if (!next) return; // last section: let it scroll natively
        event.preventDefault();
        animateTo(next.offsetTop);
      } else {
        const above = scrollTop - sectionTop;
        if (above > EPSILON) {
          // More content above in this section: scroll it, stop at its top.
          if (-event.deltaY >= above) {
            event.preventDefault();
            container.scrollTop = sectionTop;
            requireNewGesture = true;
          }
          return;
        }
        const previous = list[index - 1];
        if (!previous) return;
        event.preventDefault();
        // Land on the previous section's bottom edge so a tall section is
        // re-entered from where you left it.
        const previousBottom = previous.offsetTop + previous.offsetHeight;
        animateTo(Math.max(previous.offsetTop, previousBottom - viewport));
      }
    };

    container.addEventListener("wheel", onWheel, { passive: false });
    container.addEventListener("scrollend", onScrollEnd);

    return () => {
      clearTimeout(unlockTimer);
      container.removeEventListener("wheel", onWheel);
      container.removeEventListener("scrollend", onScrollEnd);
    };
  }, [enabled, containerRef, sectionSelector, minWidth]);
};
