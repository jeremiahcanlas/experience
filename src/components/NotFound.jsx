import * as m from "motion/react-m";
import Button from "./button/Button";
import { notFoundCopy } from "../content/copy";
import { fadeIn } from "../utils/reveal";
import { ROUTE } from "../utils/routes";

const NotFound = () => (
  <div className="redirect-page">
    <m.h1 {...fadeIn({ from: "top" })}>{notFoundCopy.title}</m.h1>
    <Button label={notFoundCopy.cta} to={ROUTE.home} className="redirect-btn" />
  </div>
);

export default NotFound;
