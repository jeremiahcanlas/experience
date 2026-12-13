import { useEffect, useRef } from "react";
import * as m from "motion/react-m";
import videoSrc from "../assets/video/rally.mp4";
import posterSrc from "../assets/video/rally-poster.webp";
import Button from "./button/Button";
import { frontRowCopy } from "../content/copy";
import { reveal } from "../utils/reveal";
import { ROUTE } from "../utils/routes";
import { SCROLL_TARGET } from "../utils/sections";

// Entrance delays (ms): title, tagline, button.
const REVEAL = { title: 0, tagline: 80, button: 160 };

// isPlaying is true while this section is the one in view (see Main).
const FrontRow = ({ ref, isPlaying }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // restart from the beginning each time the section comes into view
    video.currentTime = 0;
    if (isPlaying) {
      // scrolling away pauses the video mid-start, which rejects play()
      video.play().catch((error) => {
        if (error.name !== "AbortError") throw error;
      });
    } else {
      video.pause();
    }
  }, [isPlaying]);

  return (
    <section className="front-row" id={SCROLL_TARGET.frontRow} ref={ref}>
      {/* not fetched until the section first plays, so it doesn't compete
          with the hero on the initial load; the poster covers the wait */}
      <video
        ref={videoRef}
        className="front-row-video"
        muted
        loop
        playsInline
        preload="none"
        poster={posterSrc}
      >
        <source src={videoSrc} type="video/mp4" />
      </video>

      <div className="content">
        <m.h2 className="fancy" {...reveal({ delay: REVEAL.title })}>
          {frontRowCopy.titleStart}{" "}
          <span className="accent">{frontRowCopy.titleHighlight}</span>
        </m.h2>
        <m.p {...reveal({ delay: REVEAL.tagline })}>{frontRowCopy.tagline}</m.p>
        <Button
          label={frontRowCopy.cta}
          to={ROUTE.price}
          revealDelay={REVEAL.button}
        />
      </div>
    </section>
  );
};

export default FrontRow;
