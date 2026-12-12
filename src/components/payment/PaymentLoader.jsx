import * as m from "motion/react-m";
import { fadeIn } from "../../utils/reveal";

// the three livery stripes sweep across while the bar fills
const STRIPES = ["stripe-yellow", "stripe-white", "stripe-red"];

// Full-screen waiting screen with a status message. The bar takes as long as
// Payment's loader step (see .loader-bar in _payment.scss).
const PaymentLoader = ({ message }) => (
  <m.div className="loader" {...fadeIn()}>
    <div className="loader-stripes" aria-hidden="true">
      {STRIPES.map((stripe) => (
        <span className={`loader-stripe ${stripe}`} key={stripe} />
      ))}
    </div>
    <div className="loader-content">
      <m.h2 className="fancy" {...fadeIn({ from: "bottom" })}>
        {message}
      </m.h2>
      <div className="loader-bar" aria-hidden="true">
        <span />
      </div>
    </div>
  </m.div>
);

export default PaymentLoader;
