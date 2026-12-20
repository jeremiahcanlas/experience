// Scroll-triggered entrance animation, spread onto motion components. The
// whole site uses this one quiet style: a short rise and fade, eased out, so
// content settles into place instead of flying in.

import { EASE_OUT } from "./motion";

const MS_PER_SECOND = 1000;
const DURATION_MS = 450;
const RISE_PX = 20;
// reveal once a fifth of the element is on screen, and only the first time
const viewport = { once: true, amount: 0.2 };

// Gap between items that reveal one after another (cards, list items).
export const STAGGER_MS = 70;

// delay: ms to wait once in view. rise: false for a plain fade, e.g. a
// full-screen overlay that shouldn't move.
export const reveal = ({ delay = 0, rise = true } = {}) => ({
  initial: { opacity: 0, y: rise ? RISE_PX : 0 },
  whileInView: { opacity: 1, y: 0 },
  viewport,
  transition: {
    duration: DURATION_MS / MS_PER_SECOND,
    delay: delay / MS_PER_SECOND,
    ease: EASE_OUT,
  },
});
