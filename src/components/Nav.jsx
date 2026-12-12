import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Link } from "react-router";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import Icon from "./Icon";
import { BRAND, navCopy } from "../content/copy";
import { ROUTE } from "../utils/routes";
import { SCROLL_TARGET, SECTION, scrollToSection } from "../utils/sections";

// The cover grows as a circle out of the hamburger button (top right).
const COVER_ORIGIN = "calc(100% - 3rem) 2.5rem";
const COVER_EASE = [0.65, 0, 0.35, 1];

const cover = {
  closed: {
    clipPath: `circle(0px at ${COVER_ORIGIN})`,
    // links leave first, then the cover closes
    transition: { duration: 0.45, ease: COVER_EASE, when: "afterChildren" },
  },
  open: {
    clipPath: `circle(150% at ${COVER_ORIGIN})`,
    // the cover finishes opening before the links come in
    transition: { duration: 0.6, ease: COVER_EASE, when: "beforeChildren" },
  },
};

const list = {
  closed: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
  open: { transition: { staggerChildren: 0.12 } },
};

const navItem = {
  closed: { opacity: 0, y: 40, transition: { duration: 0.2 } },
  open: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const Nav = ({ section }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [prevSection, setPrevSection] = useState(section);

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
  // panel, see _nav.scss); everywhere else, and over the open menu, it is a
  // solid navy bar.
  const isOverHero = section === SECTION.hero && !isMenuOpen;
  const navClass = isOverHero ? "nav nav-over-hero" : "nav nav-solid";

  return (
    <header className={navClass}>
      <div className="nav-brand">
        <Link to={ROUTE.home} onClick={closeMenu}>
          <m.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1,
              type: "tween",
            }}
          >
            {BRAND}
          </m.span>
        </Link>
      </div>

      <m.button
        type="button"
        className="hamburger reset-button"
        aria-label={isMenuOpen ? navCopy.closeMenu : navCopy.openMenu}
        aria-expanded={isMenuOpen}
        onClick={toggleMenu}
        transition={{
          duration: 0.2,
          type: "tween",
        }}
        whileHover={{ scale: 1.1 }}
      >
        <Icon icon={isMenuOpen ? faXmark : faBars} />
      </m.button>

      <AnimatePresence>
        {isMenuOpen && (
          <m.nav
            className="nav-cover"
            aria-label={navCopy.menuLabel}
            variants={cover}
            initial="closed"
            animate="open"
            exit="closed"
            onClick={closeMenu}
          >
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
