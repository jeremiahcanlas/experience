import * as m from "motion/react-m";
import { reveal } from "../../utils/reveal";

// The three livery stripes sweep across while the bar fills. Their colours
// come from .livery-stripes in _helper.scss, in this order.
const STRIPES = ["yellow", "white", "red"];

// Full-screen waiting screen with a status message. The bar fills over
// durationMs, the length of Payment's loader step.
const PaymentLoader = ({ message, durationMs }) => (
  <m.div className="loader" {...reveal({ rise: false })}>
    <div className="livery-stripes loader-stripes" aria-hidden="true">
      {STRIPES.map((colour) => (
        <span className="stripe" key={colour} />
      ))}
    </div>
    <div className="loader-content">
      <m.h2 className="fancy" {...reveal()}>
        {message}
      </m.h2>
      <div
        className="loader-bar"
        style={{ "--loader-duration": durationMs }}
        aria-hidden="true"
      >
        <span />
      </div>
    </div>
  </m.div>
);

export default PaymentLoader;
