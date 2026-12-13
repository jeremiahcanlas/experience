import * as m from "motion/react-m";
import MotionRouterLink from "./MotionRouterLink";
import { reveal } from "../../utils/reveal";

// Renders the interactive element itself (router link, external link or
// <button>) so it is never nested inside another link or button.
// revealDelay (ms) makes it rise in on scroll; leave it out when the button
// sits inside something that already reveals, so it doesn't animate twice.
const Button = ({
  label,
  to,
  href,
  onClick,
  type = "button",
  className,
  style,
  revealDelay,
}) => {
  const shared = {
    className: className ? `button ${className}` : "button",
    style,
    ...(revealDelay === undefined ? {} : reveal({ delay: revealDelay })),
  };
  const content = <span className="button-label">{label}</span>;

  if (to) {
    return (
      <MotionRouterLink to={to} onClick={onClick} {...shared}>
        {content}
      </MotionRouterLink>
    );
  }

  if (href) {
    return (
      <m.a href={href} target="_blank" rel="noopener noreferrer" {...shared}>
        {content}
      </m.a>
    );
  }

  return (
    <m.button type={type} onClick={onClick} {...shared}>
      {content}
    </m.button>
  );
};

export default Button;
