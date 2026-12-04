import * as m from "motion/react-m";
import speakerImage from "../assets/images/speaker.webp";
import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import Icon from "./Icon";
import Lines from "./Lines";
import { soundCopy } from "../content/copy";
import { fadeIn } from "../utils/reveal";
import { SCROLL_TARGET, scrollToSection } from "../utils/sections";

// Entrance order (ms): title, tagline, the two speakers, scroll arrow.
const REVEAL = {
  title: { delay: 300, duration: 1000 },
  tagline: { delay: 500, duration: 2000 },
  firstSpeaker: { delay: 500, duration: 1500 },
  secondSpeaker: { delay: 800, duration: 1500 },
  scrollArrow: { delay: 600, duration: 1500 },
};

const Sound = ({ ref }) => (
  <section className="sound-container" id={SCROLL_TARGET.sound} ref={ref}>
    <div className="sound-intro">
      <m.h2 {...fadeIn({ from: "left", ...REVEAL.title })}>
        {soundCopy.title}
      </m.h2>
      <m.p {...fadeIn(REVEAL.tagline)}>
        <Lines lines={soundCopy.taglineLines} />
      </m.p>
    </div>

    <div className="speakers">
      <m.img
        className="speaker-high"
        src={speakerImage}
        alt=""
        {...fadeIn(REVEAL.firstSpeaker)}
      />
      <m.img
        className="speaker-low"
        src={speakerImage}
        alt=""
        {...fadeIn(REVEAL.secondSpeaker)}
      />
    </div>

    <m.div
      className="scroll"
      {...fadeIn({ from: "top", ...REVEAL.scrollArrow })}
    >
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
