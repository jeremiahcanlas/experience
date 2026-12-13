import * as m from "motion/react-m";
import Button from "./button/Button";
import { notFoundCopy } from "../content/copy";
import { reveal } from "../utils/reveal";
import { ROUTE } from "../utils/routes";

// Entrance delays (ms): title, button.
const REVEAL = { title: 0, button: 80 };

const NotFound = () => (
  <div className="redirect-page">
    <m.h1 {...reveal({ delay: REVEAL.title })}>{notFoundCopy.title}</m.h1>
    <Button
      label={notFoundCopy.cta}
      to={ROUTE.home}
      className="redirect-btn"
      revealDelay={REVEAL.button}
    />
  </div>
);

export default NotFound;
