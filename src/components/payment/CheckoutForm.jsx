import { useState } from "react";
import Button from "../button/Button";
import Field from "./Field";
import { plans } from "../../content/plans";
import { paymentCopy } from "../../content/copy";

const EMAIL_PATTERN = /^\w+(@\w+)(\.\w+)$/i;

const { fields } = paymentCopy;

const isValidName = (value) => value !== "";
const isValidEmail = (value) => EMAIL_PATTERN.test(value);

// Plan choice plus billing details. Only name and email are real inputs; the
// address and card fields are disabled placeholders. Calls onSubmit with the
// customer's name and email once both are valid.
const CheckoutForm = ({ planId, onSelectPlan, onSubmit }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  // errors show once a field has been edited, or after a failed submit
  const [showNameError, setShowNameError] = useState(false);
  const [showEmailError, setShowEmailError] = useState(false);

  const handleNameChange = (event) => {
    setName(event.target.value);
    setShowNameError(!isValidName(event.target.value));
  };

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
    setShowEmailError(!isValidEmail(event.target.value));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nameIsValid = isValidName(name);
    const emailIsValid = isValidEmail(email);
    if (nameIsValid && emailIsValid) {
      onSubmit({ name, email });
      return;
    }
    setShowNameError(!nameIsValid);
    setShowEmailError(!emailIsValid);
  };

  return (
    <div className="payment-form">
      <p className="tag">{paymentCopy.demoTag}</p>
      <h1 className="fancy">{paymentCopy.title}</h1>
      <form noValidate onSubmit={handleSubmit}>
        <div className="tiers">
          <p>{paymentCopy.planStep}</p>
          <div className="labels">
            {plans.map((plan) => (
              <label
                htmlFor={plan.id}
                className="plan-option"
                style={{ borderTopColor: plan.color }}
                key={plan.id}
              >
                <input
                  type="radio"
                  name="plan"
                  value={plan.id}
                  id={plan.id}
                  onChange={(event) => onSelectPlan(event.target.value)}
                  checked={planId === plan.id}
                />
                <span className="plan-option-name">{plan.tier}</span>
                <span className="plan-option-summary">{plan.summary}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="credentials">
          <div className="billing">
            <p>{paymentCopy.billingStep}</p>

            <Field
              id="name"
              label={fields.name.label}
              required
              invalid={showNameError}
              errorMessage={fields.name.error}
              onChange={handleNameChange}
            />
            <Field
              id="email"
              label={fields.email.label}
              type="email"
              required
              invalid={showEmailError}
              errorMessage={fields.email.error}
              onChange={handleEmailChange}
            />
            <Field id="address" {...fields.address} disabled />

            <div className="split">
              <Field id="city" {...fields.city} disabled />
              <Field id="postal" {...fields.postal} disabled />
            </div>
          </div>

          <div className="credit">
            <p>{paymentCopy.creditStep}</p>
            <Field id="card-name" {...fields.cardName} disabled />
            <Field id="card-number" {...fields.cardNumber} disabled />

            <div className="split">
              <Field id="expiry-month" {...fields.expiryMonth} disabled />
              <Field id="expiry-year" {...fields.expiryYear} disabled />
            </div>

            <Field id="cvv" {...fields.cvv} disabled />
          </div>
        </div>

        <p className="terms">
          {paymentCopy.termsIntro} <span>{paymentCopy.termsOfService}</span> &{" "}
          <span>{paymentCopy.privacyPolicy}</span>.
        </p>
        <Button
          label={paymentCopy.checkout}
          type="submit"
          className="payment-btn button-dark"
        />
      </form>
    </div>
  );
};

export default CheckoutForm;
