import * as m from "motion/react-m";
import { useLocation } from "react-router";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import Icon from "./Icon";
import Perks from "./Perks";
import Button from "./button/Button";
import { BRAND, footerCopy } from "../content/copy";
import { fadeIn } from "../utils/reveal";
import { ROUTE } from "../utils/routes";

// Entrance order (ms). Call to action: heading, tagline, button.
// Bottom bar: email, logo, credit.
const REVEAL = {
  ctaHeading: { delay: 500, duration: 1000 },
  ctaTagline: { delay: 1000, duration: 1000 },
  ctaButton: { delay: 1500, duration: 1000 },
  contact: { delay: 500, duration: 1000 },
  logo: { delay: 700, duration: 1000 },
  credit: { delay: 1200, duration: 1000 },
};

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
                  {...fadeIn({ from: "bottom", ...REVEAL.ctaHeading })}
                >
                  {footerCopy.ctaStart}{" "}
                  <span className="accent-red">{footerCopy.ctaHighlight}</span>
                </m.h2>
                <m.p {...fadeIn({ from: "bottom", ...REVEAL.ctaTagline })}>
                  {footerCopy.ctaTagline}
                </m.p>
              </div>
              <div className="footer-btn">
                <Button
                  label={footerCopy.cta}
                  to={ROUTE.price}
                  className="button-dark"
                  {...REVEAL.ctaButton}
                />
              </div>
            </>
          )}
        </div>
      )}
      <div className="footer-bottom">
        <m.div
          className="footer-contact"
          {...fadeIn({ from: "left", ...REVEAL.contact })}
        >
          <Icon icon={faEnvelope} />
          <p>{footerCopy.supportEmail}</p>
        </m.div>
        <div className="footer-credit">
          <m.p className="footer-logo fancy" {...fadeIn(REVEAL.logo)}>
            {BRAND}
          </m.p>
          <m.p className="footer-copyright" {...fadeIn(REVEAL.credit)}>
            {footerCopy.credit(new Date().getFullYear())}
          </m.p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
