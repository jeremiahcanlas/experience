import * as m from "motion/react-m";
import { perks } from "../content/perks";
import { fadeIn } from "../utils/reveal";
import { SCROLL_TARGET } from "../utils/sections";

// the perks fade up one after another
const REVEAL = { perk: { duration: 600 }, perkStagger: 90 };

const Perks = ({ ref }) => (
  <section className="perks-container" id={SCROLL_TARGET.perks} ref={ref}>
    <div className="perks-content">
      <div className="perks">
        {perks.map((perk, index) => (
          <m.div
            className="perk"
            key={perk.title}
            {...fadeIn({
              from: "bottom",
              ...REVEAL.perk,
              delay: (index + 1) * REVEAL.perkStagger,
            })}
          >
            <div className="border" style={{ borderColor: perk.color }}></div>
            <h3 style={{ color: perk.color }}>{perk.title}</h3>
            <p>{perk.content}</p>
          </m.div>
        ))}
      </div>
    </div>
  </section>
);

export default Perks;
