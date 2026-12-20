import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Link } from "react-router";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import Icon from "./Icon";
import { BRAND, navCopy } from "../content/copy";
import { EASE_OUT } from "../utils/motion";
import { ROUTE } from "../utils/routes";
import { SCROLL_TARGET, SECTION, scrollToSection } from "../utils/sections";

// The cover is a navy circle that grows out of the hamburger button. It is
// scaled rather than revealed with clip-path: a transform only moves an
// already-painted layer, while clip-path repaints the whole screen each frame
// on most phones. Opening eases out so it moves on the very first frame.
const EASE_IN = [0.64, 0, 0.78, 0];

const circle = {
  closed: { scale: 0, transition: { duration: 0.3, ease: EASE_IN } },
  open: { scale: 1, transition: { duration: 0.45, ease: EASE_OUT } },
};

// the livery stripes fade in once the circle has covered their corner
const stripes = {
  closed: { opacity: 0, transition: { duration: 0.15 } },
  open: { opacity: 1, transition: { delay: 0.15, duration: 0.3 } },
};

// the links follow the circle in, and everything closes together
const list = {
  closed: {},
  open: { transition: { delayChildren: 0.12, staggerChildren: 0.06 } },
};

const navItem = {
  closed: { opacity: 0, y: 24, transition: { duration: 0.15 } },
  open: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE_OUT } },
};

const Nav = ({ section }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [prevSection, setPrevSection] = useState(section);
  // true from opening until the cover has finished closing, so the brand and
  // burger stay white while the navy cover is still behind them
  const [isCoverShown, setIsCoverShown] = useState(false);

  if (isMenuOpen && !isCoverShown) {
    setIsCoverShown(true);
  }

  // close the menu whenever the section in view changes
  if (section !== prevSection) {
    setPrevSection(section);
    setIsMenuOpen(false);
  }

  useEffect(() => {
    if (!isMenuOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const isCheckout = section === SECTION.checkout;
  // Over the hero the bar is see-through (and navy on the phone hero's yellow
  // panel, see _nav.scss); everywhere else it is a solid navy bar. Opening the
  // menu leaves the bar's background alone, because the cover circle already
  // puts navy behind it; changing it would flash a navy strip across the top.
  const barClass =
    section === SECTION.hero ? "nav nav-over-hero" : "nav nav-solid";
  const navClass = isCoverShown ? `${barClass} nav-menu-open` : barClass;

  return (
    <header className={navClass}>
      <div className="nav-brand">
        <Link to={ROUTE.home} onClick={closeMenu}>
          <span>{BRAND}</span>
        </Link>
      </div>

      <button
        type="button"
        className="hamburger reset-button"
        aria-label={isMenuOpen ? navCopy.closeMenu : navCopy.openMenu}
        aria-expanded={isMenuOpen}
        onClick={toggleMenu}
      >
        <Icon icon={isMenuOpen ? faXmark : faBars} />
      </button>

      <AnimatePresence onExitComplete={() => setIsCoverShown(false)}>
        {isMenuOpen && (
          <m.nav
            className="nav-cover"
            aria-label={navCopy.menuLabel}
            initial="closed"
            animate="open"
            exit="closed"
            onClick={closeMenu}
          >
            <m.div
              className="nav-cover-circle"
              variants={circle}
              aria-hidden="true"
            />
            <m.div
              className="nav-cover-stripes"
              variants={stripes}
              aria-hidden="true"
            />
            <m.ul className="dropdown" variants={list}>
              <m.li className="nav-item" variants={navItem}>
                <Link to={ROUTE.home} onClick={closeMenu}>
                  {navCopy.home}
                </Link>
              </m.li>
              {/* checkout has no perks section to scroll to */}
              {!isCheckout && (
                <m.li className="nav-item" variants={navItem}>
                  <button
                    type="button"
                    className="reset-button"
                    onClick={() => {
                      closeMenu();
                      scrollToSection(SCROLL_TARGET.perks);
                    }}
                  >
                    {navCopy.perks}
                  </button>
                </m.li>
              )}
              <m.li className="nav-item" variants={navItem}>
                <Link to={ROUTE.price} onClick={closeMenu}>
                  {navCopy.packages}
                </Link>
              </m.li>
            </m.ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Nav;
