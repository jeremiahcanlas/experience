import * as m from "motion/react-m";
import { faCar } from "@fortawesome/free-solid-svg-icons";
import Button from "../button/Button";
import Icon from "../Icon";
import { paymentCopy } from "../../content/copy";
import { PORTFOLIO_URL } from "../../content/links";
import { fadeIn } from "../../utils/reveal";

// "JOHN smith" -> "john"; the stylesheet capitalizes it to "John".
const firstNameOf = (fullName) => fullName.trim().split(" ")[0].toLowerCase();

// The thank-you page shown after checkout. order comes from Payment.
const OrderConfirmation = ({ order, planName }) => (
  <div className="confirmation-page">
    <m.div {...fadeIn({ from: "bottom" })}>
      <Icon icon={faCar} />
      <h1>
        {paymentCopy.thanks} <span>{firstNameOf(order.name)}</span> !
      </h1>
      <div>
        <p>{paymentCopy.subscribed}</p>
        <p>
          {paymentCopy.detailsIntro} <b>{paymentCopy.detailsHighlight}</b>{" "}
          {paymentCopy.detailsOutro}
        </p>
      </div>
      <div className="order-details">
        <p>
          <b>{paymentCopy.orderNumber} </b>
          {order.number}
        </p>
        <p>
          <b>{paymentCopy.membership}</b>{" "}
          <span className="membership-tier">{planName}</span>
        </p>
        <p>
          <b>{paymentCopy.startDate}</b> {order.startDate}
        </p>
        <p>
          {paymentCopy.emailed} <b>{order.email}</b>
        </p>
      </div>
      <Button
        label={paymentCopy.downloadApp}
        href={PORTFOLIO_URL}
        className="confirm-btn button-dark"
      />
    </m.div>
  </div>
);

export default OrderConfirmation;
