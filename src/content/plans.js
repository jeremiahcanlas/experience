// id is what the app stores and passes around; tier is the display name.
// accent picks the plan's livery colour ([data-accent] in _theme.scss).
export const plans = [
  {
    id: "basic",
    tier: "Basic",
    duration: "Monthly",
    price: 9.99,
    summary: "SD 720P + 1 device",
    recommended: false,
    accent: "yellow",
  },
  {
    id: "advanced",
    tier: "Advanced",
    duration: "Monthly",
    price: 12.99,
    summary: "HD 1080P + 3 devices",
    recommended: true,
    accent: "green",
  },
  {
    id: "pro",
    tier: "Pro",
    duration: "Monthly",
    price: 15.99,
    summary: "4K UHD + 5 devices",
    recommended: false,
    accent: "red",
  },
];
