import * as m from "motion/react-m";
import Button from "../button/Button";
import { paymentCopy } from "../../content/copy";
import { PORTFOLIO_URL } from "../../content/links";
import { fadeIn } from "../../utils/reveal";
import { ROUTE } from "../../utils/routes";

// "JOHN smith" -> "john"; the stylesheet capitalizes it to "John".
const firstNameOf = (fullName) => fullName.trim().split(" ")[0].toLowerCase();

// The thank-you page shown after checkout, laid out as a race entry ticket.
// order comes from Payment.
const OrderConfirmation = ({ order, planName, planSummary }) => (
  <div className="confirmation-page">
    <m.div className="confirmation" {...fadeIn({ from: "bottom" })}>
      <p className="tag">{paymentCopy.confirmedTag}</p>
      <h1 className="fancy">
        {paymentCopy.thanks} <span>{firstNameOf(order.name)}</span> !
      </h1>
      <p className="confirmation-intro">{paymentCopy.subscribed}</p>

      <div className="ticket">
        <div className="ticket-head">
          <p className="ticket-title">{paymentCopy.ticketTitle}</p>
          <p className="ticket-number">#{order.number}</p>
        </div>
        <dl className="ticket-details">
          <div>
            <dt>{paymentCopy.orderNumber}</dt>
            <dd>{order.number}</dd>
          </div>
          <div>
            <dt>{paymentCopy.membership}</dt>
            <dd className="membership-tier">{planName}</dd>
          </div>
          <div>
            <dt>{paymentCopy.startDate}</dt>
            <dd>{order.startDate}</dd>
          </div>
          <div>
            <dt>{paymentCopy.streaming}</dt>
            <dd>{planSummary}</dd>
          </div>
        </dl>
        <p className="ticket-email">
          {paymentCopy.emailed} <b>{order.email}</b>
        </p>
      </div>

      <div className="confirmation-buttons">
        <Button label={paymentCopy.downloadApp} href={PORTFOLIO_URL} />
        <Button
          label={paymentCopy.backHome}
          to={ROUTE.home}
          className="button-outline"
        />
      </div>
    </m.div>
  </div>
);

export default OrderConfirmation;
