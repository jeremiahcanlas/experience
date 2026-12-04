// All user-facing text, grouped by the component that shows it.

export const BRAND = "EXP.RALLY";

export const navCopy = {
  home: "HOME",
  perks: "PERKS",
  packages: "PACKAGES",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  menuLabel: "Main",
};

export const heroCopy = {
  titleStart: "INTERACTIVE",
  titleHighlight: " RALLY ",
  titleEnd: "EXPERIENCE",
  taglineLines: [
    "Experience breathtaking rally like never",
    "before and from the comfort of your own home",
  ],
  cta: "Learn More",
};

export const soundCopy = {
  title: "EXCEPTIONAL SOUND",
  taglineLines: ["Experience live versions of your", "favourite rally team"],
  scrollLabel: "Scroll to front row seats",
};

export const frontRowCopy = {
  title: "FRONT ROW SEATS",
  tagline: "Experience rally racing up close and personal.",
  cta: "try it now",
};

export const reviewsCopy = {
  title: "REVIEWS",
  imageAlt: "thumbs up",
  ratingLabel: (rate, max) => `${rate} out of ${max} stars`,
};

export const priceCopy = {
  title: "PRICING",
  tagline: "Choose from three subscription based payment models.",
  recommended: "MOST POPULAR ✨",
  free: "FREE",
  select: "select",
};

const SAMPLE_ONLY = "Sample Only";
const DATE_PLACEHOLDER = " MM/YY";

export const paymentCopy = {
  title: "PAYMENT",
  planStep: "1. Select your plan",
  billingStep: "2. Billing Information",
  creditStep: "3. Credit Information",
  fields: {
    name: { label: "FULL NAME *", error: "PLEASE ENTER A VALID NAME" },
    email: { label: "EMAIL *", error: "PLEASE ENTER A VALID EMAIL" },
    address: { label: "BILLING ADDRESS", placeholder: SAMPLE_ONLY },
    city: { label: "CITY", placeholder: SAMPLE_ONLY },
    postal: { label: "POSTAL CODE", placeholder: " A1A 1A1" },
    cardName: { label: "CARDHOLDER'S NAME", placeholder: SAMPLE_ONLY },
    cardNumber: { label: "CARD NUMBER", placeholder: SAMPLE_ONLY },
    expiryMonth: { label: "EXP MONTH", placeholder: DATE_PLACEHOLDER },
    expiryYear: { label: "EXP YEAR", placeholder: DATE_PLACEHOLDER },
    cvv: { label: "CVV", placeholder: SAMPLE_ONLY },
  },
  termsIntro: "By continuing, I acknowledge that I’ve read and agree to the",
  termsOfService: "Terms of Service",
  privacyPolicy: "Privacy Policy",
  checkout: "Checkout",
  loaderAlt: "nyancat",
  addingMembership: (tierName) =>
    `ADDING ${tierName.toUpperCase()} MEMBERSHIP...`,
  processing: "Processing your order...",
  thanks: "Thank you,",
  subscribed: "Thank you for subscribing.",
  detailsIntro: "Please find your",
  detailsHighlight: "order details",
  detailsOutro: "below:",
  orderNumber: "Order Number:",
  membership: "Membership:",
  startDate: "Start date:",
  emailed: "We've emailed a copy of this invoice to",
  downloadApp: "download app",
  dateLocale: "en-US",
};

export const footerCopy = {
  ctaStart: "GET",
  ctaEnd: "NOW",
  ctaTagline: "Purchase and download the app",
  cta: "try it now",
  supportEmail: "SUPPORT@EXPERIENCERALLY.COM",
  credit: (year) => `${year} © By yours truly, Jeremiah Canlas 🌶️`,
};

export const notFoundCopy = {
  title: "WRONG WAY, HOMIE ⛔️",
  cta: "HOME",
};
