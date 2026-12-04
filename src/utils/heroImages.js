// Hero photos, pre-resized to WIDTHS and encoded as AVIF and WebP
// (src/assets/hero/<name>-<width>.<format>). The placeholder is a 24px-wide
// preview shown blurred while the full image loads.
const WIDTHS = [640, 1280, 1920, 2560];
const FALLBACK_WIDTH = 1280;

const files = import.meta.glob("../assets/hero/*.{avif,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

const fileUrl = (name, width, format) => {
  const url = files[`../assets/hero/${name}-${width}.${format}`];
  if (!url) throw new Error(`Missing hero image ${name}-${width}.${format}`);
  return url;
};

const srcSet = (name, format) =>
  WIDTHS.map((width) => `${fileUrl(name, width, format)} ${width}w`).join(", ");

const photos = [
  {
    name: "car1",
    placeholder:
      "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAAAQBACdASoYABAAPu1oqk6ppiQiMAgBMB2JYgCdMoADTp2ueR+DnT+IAAD+z7FdbQFFMF0eVIm8mTgXMK8eNV8BwTRQIWj/1XU7Yo2mQTGTNgRONXLQVk2AEdtH6QdC0fsFgLz/frAAAA==",
  },
  {
    name: "car2",
    placeholder:
      "data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAAAQBACdASoYABAAPu1iqU2ppaOiMAgBMB2JQBOmUABsDpQf78BUGODNaAD+6eGS3ZOxguNjiuE2UfbtgyAOGAoWQZkDSrT7s5rzJC9mDIaPbt3MIB1DGj95IVwpGk+qmylpAsxGzb1OTHt1nx4Iuqg4zW6KsLqDT6nKxJyoAAA=",
  },
  {
    name: "car3",
    placeholder:
      "data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAAAwBACdASoYABAAPu1iqU2ppaQiMAgBMB2JYwC+SCK58Q9OLrv8d9M5oHgA/tk5sCu2ll3w8dlCponx4/OXB3admkR6vn/+GcMOH7g5OU2fZwpEVEKAcJ4i88sRuUVKi/zFwwK5pUS7unr4d7EBlnsm2AkkiaitHq8fWAbUw91aD90RcAA=",
  },
];

export const heroImages = photos.map(({ name, placeholder }) => ({
  name,
  placeholder,
  avifSrcSet: srcSet(name, "avif"),
  webpSrcSet: srcSet(name, "webp"),
  fallbackSrc: fileUrl(name, FALLBACK_WIDTH, "webp"),
}));
