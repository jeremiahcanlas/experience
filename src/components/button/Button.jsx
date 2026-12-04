import * as m from "motion/react-m";
import { Link } from "react-router";
import { fadeIn } from "../../utils/reveal";

const MotionLink = m.create(Link);

// Renders the interactive element itself (router link, external link or
// <button>) so it is never nested inside another link or button.
const Button = ({
  label,
  to,
  href,
  onClick,
  type = "button",
  className,
  style,
  duration,
  delay,
}) => {
  const shared = {
    className: className ? `button ${className}` : "button",
    style,
    ...fadeIn({ duration, delay }),
  };
  const content = <span className="button-label">{label}</span>;

  if (to) {
    return (
      <MotionLink to={to} onClick={onClick} {...shared}>
        {content}
      </MotionLink>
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
