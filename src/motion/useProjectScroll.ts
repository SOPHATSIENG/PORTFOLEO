import { useLayoutEffect, useRef, useState } from "react";

export function useProjectScroll(collection: string, reduced: boolean | null) {
  const runway = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);

  useLayoutEffect(() => {
    const box = runway.current;
    const row = track.current;
    const tabs = box?.querySelector(".portfolio-tabs");
    if (!box || !row || !tabs) return;
    let distance = 0;
    let pinTop = 0;
    let lastPosition = 0;
    let lastLeft = 0;
    let anchor = 0;
    let anchorLeft = 0;
    const position = () =>
      Math.min(distance, Math.max(0, pinTop - box.getBoundingClientRect().top));

    function measure() {
      if (!box || !row || !tabs) return;
      const width = row.scrollWidth - row.clientWidth;
      setOverflow(width > 1);
      const panel = box.firstElementChild!.getBoundingClientRect();
      const height = panel.height;
      // Keep the tabs below the space reserved for the fixed navigation.
      const clearance = parseFloat(getComputedStyle(box.firstElementChild!).paddingTop);
      const tabsOffset = tabs.getBoundingClientRect().top - panel.top;
      const halfGap = (window.innerHeight - row.clientHeight) / 2;
      const centered = halfGap - (height - row.clientHeight);
      pinTop = Math.min(0, Math.max(clearance - tabsOffset, centered));
      // Allow normal scrolling when pinning would clip the cards.
      const bottomPadding = parseFloat(getComputedStyle(row).paddingBottom);
      const fits = pinTop + height - bottomPadding <= window.innerHeight;
      distance = reduced || !fits ? 0 : width;
      box.style.setProperty("--pin", pinTop + "px");
      box.style.height = distance ? height + distance + "px" : "";
      box.style.marginBottom = distance ? Math.max(0, halfGap) + "px" : "";
      box.classList.toggle("pinned", distance > 0);
      anchor = anchorLeft = 0;
      lastPosition = position();
      if (distance) row.scrollLeft = lastPosition;
      lastLeft = row.scrollLeft;
    }

    // Map each page position to the same card offset in both directions.
    // A manual swipe adds a waypoint without moving either endpoint.
    function scroll() {
      if (!distance || !row) return;
      const current = position();
      if (current === lastPosition) return;
      if (Math.abs(row.scrollLeft - lastLeft) > 1) {
        anchor = lastPosition;
        anchorLeft = row.scrollLeft;
      }
      const offset =
        current === anchor
          ? anchorLeft
          : current < anchor
            ? (anchorLeft * current) / anchor
            : anchorLeft +
              ((distance - anchorLeft) * (current - anchor)) /
                (distance - anchor);
      row.scrollTo({ left: offset, behavior: "instant" });
      lastPosition = current;
      lastLeft = row.scrollLeft;
      if (current === 0 || current === distance) anchor = anchorLeft = 0;
    }

    const observer = new ResizeObserver(measure);
    observer.observe(row);
    observer.observe(box.firstElementChild!);
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", scroll);
      box.style.height = "";
      box.style.marginBottom = "";
      box.classList.remove("pinned");
    };
  }, [collection, reduced]);
  return { runway, track, overflow };
}
