import * as m from "motion/react-m";
import { useHref, useLinkClickHandler } from "react-router";

// A router link that can animate. Not m.create(Link): Link hands its ref a new
// callback on every render, which Motion reads as the element unmounting and
// remounting, so a re-render resets the reveal and leaves the link hidden.
// These are the same hooks Link uses, on a plain motion <a> with a stable ref.
const MotionRouterLink = ({ to, onClick, children, ...motionProps }) => {
  const href = useHref(to);
  const navigate = useLinkClickHandler(to);

  const handleClick = (event) => {
    onClick?.(event);
    // like Link: a caller can cancel the navigation with preventDefault()
    if (!event.defaultPrevented) navigate(event);
  };

  return (
    <m.a href={href} onClick={handleClick} {...motionProps}>
      {children}
    </m.a>
  );
};

export default MotionRouterLink;
