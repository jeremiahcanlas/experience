import * as m from "motion/react-m";
import { useLocation } from "react-router";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import Icon from "./Icon";
import Perks from "./Perks";
import Button from "./button/Button";
import { BRAND, footerCopy } from "../content/copy";
import { reveal } from "../utils/reveal";
import { ROUTE } from "../utils/routes";

// Entrance delays (ms) for the call to action: heading, tagline, button.
// The bottom bar (email, logo, credit) stays still.
const REVEAL = { ctaHeading: 0, ctaTagline: 80, ctaButton: 160 };

const Footer = () => {
  const { pathname } = useLocation();
  const isPrice = pathname === ROUTE.price;
  // checkout is mid-purchase, so it skips the call to action
  const showCta = pathname !== ROUTE.checkout;

  return (
    <footer className="footer">
      {showCta && (
        <div className="footer-cta">
          {isPrice ? (
            <Perks />
          ) : (
            <>
              <div className="content">
                <m.h2
                  className="fancy"
                  {...reveal({ delay: REVEAL.ctaHeading })}
                >
                  {footerCopy.ctaStart}{" "}
                  <span className="accent-red">{footerCopy.ctaHighlight}</span>
                </m.h2>
                <m.p {...reveal({ delay: REVEAL.ctaTagline })}>
                  {footerCopy.ctaTagline}
                </m.p>
              </div>
              <div className="footer-btn">
                <Button
                  label={footerCopy.cta}
                  to={ROUTE.price}
                  className="button-dark"
                  revealDelay={REVEAL.ctaButton}
                />
              </div>
            </>
          )}
        </div>
      )}
      <div className="footer-bottom">
        <div className="footer-contact">
          <Icon icon={faEnvelope} />
          <p>{footerCopy.supportEmail}</p>
        </div>
        <div className="footer-credit">
          <p className="footer-logo fancy">{BRAND}</p>
          <p className="footer-copyright">
            {footerCopy.credit(new Date().getFullYear())}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
