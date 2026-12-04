import { useEffect } from "react";
import Hero from "./Hero";
import Sound from "./Sound";
import FrontRow from "./FrontRow";
import Reviews from "./Reviews";
import Perks from "./Perks";
import useSectionObserver from "../hooks/useSectionObserver";
import { SECTION } from "../utils/sections";

const Main = ({ section, onSection, isMobile }) => {
  // the sections below report themselves as they scroll into view
  useEffect(() => {
    onSection(SECTION.none);
  }, [onSection]);

  const heroRef = useSectionObserver(SECTION.hero, onSection);
  const soundRef = useSectionObserver(SECTION.sound, onSection);
  const frontRowRef = useSectionObserver(SECTION.frontRow, onSection);
  const perksRef = useSectionObserver(SECTION.perks, onSection);
  const reviewsRef = useSectionObserver(SECTION.reviews, onSection);

  return (
    <div className="main landing">
      <Hero ref={heroRef} />
      <Sound ref={soundRef} />
      <FrontRow ref={frontRowRef} isPlaying={section === SECTION.frontRow} />
      <Perks ref={perksRef} />
      <Reviews ref={reviewsRef} isMobile={isMobile} />
    </div>
  );
};

export default Main;
