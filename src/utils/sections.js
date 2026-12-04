// Names reported to App as the user scrolls, read by Nav and FrontRow.
export const SECTION = {
  none: "",
  hero: "hero",
  sound: "sound",
  frontRow: "frontRow",
  perks: "perks",
  reviews: "reviews",
  price: "price",
  checkout: "checkout",
};

// Element ids that in-page scroll buttons jump to.
export const SCROLL_TARGET = {
  sound: "sound",
  frontRow: "front-row",
  perks: "perks",
};

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export const scrollToSection = (id) => {
  const behavior = window.matchMedia(REDUCED_MOTION_QUERY).matches
    ? "auto"
    : "smooth";
  document.getElementById(id)?.scrollIntoView({ behavior });
};
