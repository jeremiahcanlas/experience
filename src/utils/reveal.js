// Scroll-triggered entrance animations, spread onto motion components.

const MS_PER_SECOND = 1000;
const DEFAULT_DURATION_MS = 1000;
// IntersectionObserver measures elements after their start offset is applied,
// so a full-size offset would delay the trigger by up to the element's own
// size (and html clips the sideways overflow). Half the size, triggered by any
// visible pixel, reveals roughly when a fifth of the resting element is visible.
const IN_VIEW_AMOUNT = "some";
const OFFSET = "50%";

const START_OFFSET = {
  left: { x: `-${OFFSET}` },
  right: { x: OFFSET },
  top: { y: `-${OFFSET}` },
  bottom: { y: OFFSET },
};

const BOUNCE_SCALE = [0.3, 1.1, 0.9, 1.03, 0.97, 1];

const viewport = { once: true, amount: IN_VIEW_AMOUNT };

const timing = (duration, delay) => ({
  duration: duration / MS_PER_SECOND,
  delay: delay / MS_PER_SECOND,
});

// from: "left" | "right" | "top" | "bottom"; omit for a plain fade.
export const fadeIn = ({
  from,
  delay = 0,
  duration = DEFAULT_DURATION_MS,
} = {}) => ({
  initial: { opacity: 0, ...(from ? START_OFFSET[from] : {}) },
  whileInView: { opacity: 1, x: 0, y: 0 },
  viewport,
  transition: { ...timing(duration, delay), ease: "easeOut" },
});

export const bounceIn = ({
  delay = 0,
  duration = DEFAULT_DURATION_MS,
} = {}) => ({
  initial: { opacity: 0, scale: BOUNCE_SCALE[0] },
  whileInView: { opacity: 1, scale: BOUNCE_SCALE },
  viewport,
  transition: timing(duration, delay),
});
