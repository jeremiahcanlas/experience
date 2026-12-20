import { useEffect, useState } from "react";
import CheckoutForm from "./payment/CheckoutForm";
import OrderConfirmation from "./payment/OrderConfirmation";
import PaymentLoader from "./payment/PaymentLoader";
import { plans } from "../content/plans";
import { paymentCopy } from "../content/copy";
import { SECTION } from "../utils/sections";

// The checkout page moves through these steps in order:
// a short "adding plan" loader, the form, a "processing" loader, the thank-you page.
const STEP = {
  addingPlan: "addingPlan",
  form: "form",
  processing: "processing",
  confirmed: "confirmed",
};

// loader steps advance on their own after LOADER_MS
const STEP_AFTER_LOADER = {
  [STEP.addingPlan]: STEP.form,
  [STEP.processing]: STEP.confirmed,
};
const LOADER_MS = 3000;

const ORDER_NUMBER_MAX = 999999;

const Payment = ({ planId, onSelectPlan, onSection }) => {
  const [step, setStep] = useState(STEP.addingPlan);
  const [order, setOrder] = useState(null);

  const selectedPlan = plans.find((plan) => plan.id === planId) ?? plans[0];

  useEffect(() => {
    onSection(SECTION.checkout);
  }, [onSection]);

  // The steps share one route, so ScrollToTop doesn't run between them. Start
  // each step at the top; otherwise the loader and the thank-you page open
  // wherever the form was scrolled to when it was submitted.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  useEffect(() => {
    const nextStep = STEP_AFTER_LOADER[step];
    if (!nextStep) return;

    const timer = setTimeout(() => setStep(nextStep), LOADER_MS);
    return () => clearTimeout(timer);
  }, [step]);

  const placeOrder = ({ name, email }) => {
    setOrder({
      name,
      email,
      number: Math.floor(Math.random() * ORDER_NUMBER_MAX),
      startDate: new Date().toLocaleString(paymentCopy.dateLocale, {
        dateStyle: "long",
      }),
    });
    setStep(STEP.processing);
  };

  // only the current step's screen is rendered
  const screens = {
    [STEP.addingPlan]: (
      <PaymentLoader
        message={paymentCopy.addingMembership(selectedPlan.tier)}
        durationMs={LOADER_MS}
      />
    ),
    [STEP.form]: (
      <CheckoutForm
        planId={selectedPlan.id}
        onSelectPlan={onSelectPlan}
        onSubmit={placeOrder}
      />
    ),
    [STEP.processing]: (
      <PaymentLoader message={paymentCopy.processing} durationMs={LOADER_MS} />
    ),
    [STEP.confirmed]: (
      <OrderConfirmation
        order={order}
        planName={selectedPlan.tier}
        planSummary={selectedPlan.summary}
      />
    ),
  };

  return <div className="payment">{screens[step]}</div>;
};

export default Payment;
