import { useEffect } from "react";
import * as m from "motion/react-m";
import Button from "./button/Button";
import { plans } from "../content/plans";
import { priceCopy } from "../content/copy";
import { fadeIn } from "../utils/reveal";
import { ROUTE } from "../utils/routes";
import { SECTION } from "../utils/sections";

// Entrance order (ms): title, tagline, then the plans one after another.
const REVEAL = {
  title: { delay: 500, duration: 800 },
  tagline: { delay: 800, duration: 1500 },
  plan: { duration: 1000 },
  planStagger: 80,
  button: { duration: 600 },
};

const Price = ({ onSection, onSelectPlan }) => {
  useEffect(() => {
    onSection(SECTION.price);
  }, [onSection]);

  return (
    <div className="price">
      <div className="main">
        <m.h1 className="fancy" {...fadeIn(REVEAL.title)}>
          {priceCopy.titleStart}{" "}
          <span className="accent">{priceCopy.titleHighlight}</span>
        </m.h1>
        <m.p {...fadeIn(REVEAL.tagline)}>{priceCopy.tagline}</m.p>
      </div>

      <div className="plans">
        {plans.map((plan, index) => (
          <m.div
            className={plan.recommended ? "plan plan-recommended" : "plan"}
            key={plan.id}
            style={{ borderTopColor: plan.color }}
            {...fadeIn({
              from: "bottom",
              ...REVEAL.plan,
              delay: (index + 1) * REVEAL.planStagger,
            })}
          >
            {plan.recommended && (
              <p className="plan-badge">{priceCopy.recommended}</p>
            )}
            <p className="plan-number" style={{ color: plan.color }}>
              {String(index + 1).padStart(2, "0")}
            </p>
            <h2 className="plan-name fancy">{plan.tier}</h2>
            <p className="plan-duration">{plan.duration}</p>
            <p className="plan-price">
              $<span>{plan.price}</span> {priceCopy.free}
            </p>

            <p className="plan-summary">{plan.summary}</p>

            <Button
              label={priceCopy.select}
              to={ROUTE.checkout}
              onClick={() => onSelectPlan(plan.id)}
              className="button-dark"
              {...REVEAL.button}
            />
          </m.div>
        ))}
      </div>
    </div>
  );
};

export default Price;
