import { useCallback } from "react";
import { SECTION } from "../utils/sections";

// A section counts as current while it crosses the middle of the viewport,
// so exactly one section is active regardless of its height.
const VIEWPORT_MIDLINE = "-50% 0px -50% 0px";

// Returns a callback ref for the section's root element.
export default function useSectionObserver(name, onSection) {
  return useCallback(
    (element) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          onSection((current) => {
            if (entry.isIntersecting) return name;
            // leaving clears the section only if no other one has taken over
            return current === name ? SECTION.none : current;
          });
        },
        { rootMargin: VIEWPORT_MIDLINE },
      );
      observer.observe(element);
      return () => observer.disconnect();
    },
    [name, onSection],
  );
}
