import * as m from "motion/react-m";
import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import Icon from "./Icon";
import Lines from "./Lines";
import { soundCopy } from "../content/copy";
import tokens from "../styles/tokens.module.scss";
import { photoByName } from "../utils/heroImages";
import { reveal } from "../utils/reveal";
import { SCROLL_TARGET, scrollToSection } from "../utils/sections";

// the Hyundai i20 in a dust cloud
const soundPhoto = photoByName("car1");
// the photo takes half the row from lg up, the full width below
const SOUND_IMAGE_SIZES = `(width >= ${tokens.screenLgMin}) 50vw, 100vw`;

// Entrance delays (ms): photo, title, tagline, scroll arrow.
const REVEAL = { photo: 0, title: 80, tagline: 160, scrollArrow: 240 };

const Sound = ({ ref }) => (
  <section className="sound-container" id={SCROLL_TARGET.sound} ref={ref}>
    <div className="sound-row">
      <m.picture className="sound-photo" {...reveal({ delay: REVEAL.photo })}>
        <source
          type="image/avif"
          srcSet={soundPhoto.avifSrcSet}
          sizes={SOUND_IMAGE_SIZES}
        />
        <img
          src={soundPhoto.fallbackSrc}
          srcSet={soundPhoto.webpSrcSet}
          sizes={SOUND_IMAGE_SIZES}
          alt={soundCopy.imageAlt}
          loading="lazy"
        />
      </m.picture>

      <div className="sound-intro">
        <m.h2 className="fancy" {...reveal({ delay: REVEAL.title })}>
          {soundCopy.titleStart}{" "}
          <span className="accent-red">{soundCopy.titleHighlight}</span>
        </m.h2>
        <m.p {...reveal({ delay: REVEAL.tagline })}>
          <Lines lines={soundCopy.taglineLines} />
        </m.p>
      </div>
    </div>

    <m.div className="scroll" {...reveal({ delay: REVEAL.scrollArrow })}>
      <button
        type="button"
        className="reset-button"
        aria-label={soundCopy.scrollLabel}
        onClick={() => scrollToSection(SCROLL_TARGET.frontRow)}
      >
        <Icon icon={faAngleDown} />
      </button>
    </m.div>
  </section>
);

export default Sound;
