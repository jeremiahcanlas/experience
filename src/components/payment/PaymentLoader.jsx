import * as m from "motion/react-m";
import loaderAnimation from "../../assets/images/loader-cat.webp";
import { paymentCopy } from "../../content/copy";
import { fadeIn } from "../../utils/reveal";

// Full-screen waiting animation with a status message.
const PaymentLoader = ({ message }) => (
  <m.div className="loader" {...fadeIn()}>
    <div className="loader-content">
      <img src={loaderAnimation} alt={paymentCopy.loaderAlt} />
      <m.h2 {...fadeIn({ from: "bottom" })}>{message}</m.h2>
    </div>
  </m.div>
);

export default PaymentLoader;
