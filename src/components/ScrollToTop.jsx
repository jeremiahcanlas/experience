import { useEffect } from "react";
import { useLocation } from "react-router";

// scrolls to the top every time the route changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default ScrollToTop;
