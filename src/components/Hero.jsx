import { useState } from "react";
import * as m from "motion/react-m";
import { heroCarCutout, photoByName } from "../utils/heroImages";
import Button from "./button/Button";
import Lines from "./Lines";
import { heroCopy } from "../content/copy";
import { reveal } from "../utils/reveal";
import { ROUTE } from "../utils/routes";
import { SCROLL_TARGET, scrollToSection } from "../utils/sections";

// The cut-out car lines up with this photo, so the hero always uses it.
const heroPhoto = photoByName("car3");

// The 3:2 photo covers the hero, so on tall screens it is drawn wider than
// the viewport: 100vh x 1.5.
const HERO_IMAGE_SIZES = "max(100vw, 150vh)";
const IMAGE_FADE_SECONDS = 1;

// The stripes sweep in one after another, then the car fades in on top.
// Their colours come from .livery-stripes in _helper.scss, in this order.
const STRIPES = [
  { colour: "yellow", delay: 0.1 },
  { colour: "white", delay: 0.22 },
  { colour: "red", delay: 0.34 },
];
const STRIPE_EASE = [0.2, 0.8, 0.2, 1];
const STRIPE_SWEEP_SECONDS = 0.9;
const CAR_FADE_SECONDS = 0.8;
const CAR_DELAY_SECONDS = 0.5;

// Entrance delays (ms): tag, title, tagline, buttons.
const REVEAL = { tag: 0, title: 80, tagline: 160, buttons: 240 };

const Hero = ({ ref }) => {
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  return (
    <section className="hero-container" ref={ref}>
      <div className="hero-art">
        <div
          className="image-placeholder"
          style={{ "--placeholder-image": `url(${heroPhoto.placeholder})` }}
          aria-hidden="true"
        />
        <picture>
          <source
            type="image/avif"
            srcSet={heroPhoto.avifSrcSet}
            sizes={HERO_IMAGE_SIZES}
          />
          <m.img
            src={heroPhoto.fallbackSrc}
            srcSet={heroPhoto.webpSrcSet}
            sizes={HERO_IMAGE_SIZES}
            alt={heroCopy.photoAlt}
            className="hero-layer"
            fetchPriority="high"
            onLoad={() => setIsImageLoaded(true)}
            initial={{ opacity: 0 }}
            animate={{ opacity: isImageLoaded ? 1 : 0 }}
            transition={{ duration: IMAGE_FADE_SECONDS }}
          />
        </picture>
        {/* desktop: darkens the left side behind the text;
            phones: the slanted livery edge along the top of the photo */}
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-stripes livery-stripes" aria-hidden="true">
          {STRIPES.map(({ colour, delay }) => (
            <m.div
              key={colour}
              className="stripe"
              initial={{ x: "-110%" }}
              animate={{ x: 0 }}
              transition={{
                duration: STRIPE_SWEEP_SECONDS,
                ease: STRIPE_EASE,
                delay,
              }}
            />
          ))}
        </div>
        <m.img
          src={heroCarCutout.fallbackSrc}
          srcSet={heroCarCutout.webpSrcSet}
          sizes={HERO_IMAGE_SIZES}
          alt=""
          aria-hidden="true"
          className="hero-layer hero-car"
          initial={{ opacity: 0 }}
          animate={{ opacity: isImageLoaded ? 1 : 0 }}
          transition={{ duration: CAR_FADE_SECONDS, delay: CAR_DELAY_SECONDS }}
        />
      </div>

      <div className="hero-content">
        <m.p className="tag" {...reveal({ delay: REVEAL.tag })}>
          {heroCopy.tag}
        </m.p>
        <m.h1 className="fancy" {...reveal({ delay: REVEAL.title })}>
          <Lines lines={heroCopy.titleLines} />
          <span className="accent">
            <Lines lines={heroCopy.titleHighlightLines} />
          </span>
        </m.h1>
        <m.p className="hero-tagline" {...reveal({ delay: REVEAL.tagline })}>
          {heroCopy.tagline}
        </m.p>
        <div className="hero-buttons">
          <Button
            label={heroCopy.cta}
            to={ROUTE.price}
            className="hero-cta"
            revealDelay={REVEAL.buttons}
          />
          <Button
            label={heroCopy.secondaryCta}
            onClick={() => scrollToSection(SCROLL_TARGET.sound)}
            className="button-outline hero-secondary"
            revealDelay={REVEAL.buttons}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
