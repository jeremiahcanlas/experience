import * as m from "motion/react-m";
import { perks } from "../content/perks";
import { reveal, STAGGER_MS } from "../utils/reveal";
import { SCROLL_TARGET } from "../utils/sections";

// the perks rise in one after another
const Perks = ({ ref }) => (
  <section className="perks-container" id={SCROLL_TARGET.perks} ref={ref}>
    <div className="perks-content">
      <div className="perks">
        {perks.map((perk, index) => (
          <m.div
            className="perk"
            key={perk.title}
            {...reveal({ delay: index * STAGGER_MS })}
          >
            <div className="border"></div>
            <h3>{perk.title}</h3>
            <p>{perk.content}</p>
          </m.div>
        ))}
      </div>
    </div>
  </section>
);

export default Perks;
