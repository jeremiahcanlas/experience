import { useState } from "react";
import * as m from "motion/react-m";
import { heroImages } from "../utils/heroImages";
import Button from "./button/Button";
import Lines from "./Lines";
import { heroCopy } from "../content/copy";
import { fadeIn } from "../utils/reveal";
import { SCROLL_TARGET, scrollToSection } from "../utils/sections";

const pickRandomImage = () =>
  heroImages[Math.floor(Math.random() * heroImages.length)];

// The 3:2 photo covers a full-screen box, so on tall screens it is drawn wider
// than the viewport: 100vh x 1.5.
const HERO_IMAGE_SIZES = "max(100vw, 150vh)";
const IMAGE_FADE_SECONDS = 1;

// Entrance order (ms): title, tagline, button.
const REVEAL = {
  title: { delay: 200, duration: 1000 },
  tagline: { delay: 400, duration: 2500 },
  button: { delay: 1000, duration: 1500 },
};

const Hero = ({ ref }) => {
  // picked once per visit
  const [heroImage] = useState(pickRandomImage);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  return (
    <section className="hero-container" ref={ref}>
      <div
        className="image-placeholder"
        style={{ backgroundImage: `url(${heroImage.placeholder})` }}
        aria-hidden="true"
      />
      <picture>
        <source
          type="image/avif"
          srcSet={heroImage.avifSrcSet}
          sizes={HERO_IMAGE_SIZES}
        />
        <m.img
          src={heroImage.fallbackSrc}
          srcSet={heroImage.webpSrcSet}
          sizes={HERO_IMAGE_SIZES}
          alt=""
          className="image"
          fetchPriority="high"
          onLoad={() => setIsImageLoaded(true)}
          initial={{ opacity: 0 }}
          animate={{ opacity: isImageLoaded ? 1 : 0 }}
          transition={{ duration: IMAGE_FADE_SECONDS }}
        />
      </picture>

      <div className="main">
        <m.h1
          className="fancy"
          {...fadeIn({ from: "bottom", ...REVEAL.title })}
        >
          {heroCopy.titleStart}
          <span className="glow">{heroCopy.titleHighlight}</span>
          {heroCopy.titleEnd}
        </m.h1>
        <m.p {...fadeIn(REVEAL.tagline)}>
          <Lines lines={heroCopy.taglineLines} />
        </m.p>
        <Button
          label={heroCopy.cta}
          onClick={() => scrollToSection(SCROLL_TARGET.sound)}
          {...REVEAL.button}
        />
      </div>
    </section>
  );
};

export default Hero;
